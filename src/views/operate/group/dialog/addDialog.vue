<template>
  <el-dialog
    :title="detailData ? '修改群组' : '新增群组'"
    :visible.sync="dialogVisible"
    width="25%"
    :before-close="closeDialog"
  >
    <el-form :model="form" :rules="rules" ref="ruleForm" label-width="70px">
      <el-form-item label="组名" prop="groupName">
        <el-input v-model="form.groupName" placeholder="请输入"></el-input>
      </el-form-item>
      <el-form-item label="排期" prop="scheduleName">
        <el-select
          v-model="form.scheduleName"
          placeholder="请选择"
          @change="handleChange"
        >
          <el-option
            v-for="item in scheduleList"
            :key="item.id"
            :label="item.scheduleName"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="生效时间">
        <el-input
          placeholder="请选择排期"
          disabled
          v-model="form.effectTime"
        ></el-input>
      </el-form-item>
      <el-form-item label="失效时间">
        <el-input
          placeholder="请选择排期"
          disabled
          v-model="form.expireTime"
        ></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/group";
export default {
  props: ["detailData", "dialogVisible"],
  data() {
    return {
      scheduleList: [], // 排期列表
      form: {
        scheduleId: null,
        id: null,
        groupName: "",
        scheduleName: null, // 排期
        effectTime: null, // 生效时间
        expireTime: null, // 失效时间
      },
      pageNum: 1,
      rules: {
        groupName: [{ required: true, message: "请输入组名", trigger: "blur" }],
        scheduleName: [
          { required: true, message: "请选择排期", trigger: "change" },
        ],
      },
    };
  },
  mounted() {
    this.getAllSchedule();
    this.echoData();
  },
  methods: {
    // 编辑数据回显
    echoData() {
      if (this.detailData) {
        for (const key in this.form) {
          if (Object.hasOwnProperty.call(this.detailData, key)) {
            this.form[key] = this.detailData[key];
          }
        }
      }
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.detailData ? this.editGroup() : this.addGroup(); // 判断是编辑还是新增
        } else {
          return false;
        }
      });
    },
    // 排期id转换
    getScheduleId() {
      const data = this.scheduleList.find(
        (ele) => ele.id === this.form.scheduleId
      );
      this.form.scheduleName = data.scheduleName;
      this.form.scheduleId = data.id;
    },
    // 新增群组
    async addGroup() {
      this.getScheduleId();
      const { msg, code } = await api.addUserGroup(this.form);
      if (code === 200) {
        this.$message.success(msg);
        this.closeDialog();
        this.$emit("resetList");
      } else {
        this.$message.error(msg);
      }
    },
    // 修改群组
    async editGroup() {
      this.getScheduleId();
      const { msg, code } = await api.updateUserGroup(this.form);
      if (code === 200) {
        this.$message.success(msg);
        this.closeDialog();
        this.$emit("resetList");
      } else {
        this.$message.error(msg);
      }
    },

    // 获取所有排期数据
    async getAllSchedule() {
      const { code, data } = await api.findAllSchedule();
      if (code === 200 && data && data.length > 0) {
        this.scheduleList = data;
      } else {
        this.scheduleList = [];
      }
    },
    // 选择排期
    handleChange(val) {
      const data = this.scheduleList.find((ele) => ele.id == val);
      if (data) {
        this.form.effectTime = data.effectTime;
        this.form.expireTime = data.expireTime;
        this.form.scheduleId = data.id;
      } else {
        this.form.effectTime = null;
        this.form.expireTime = null;
      }
    },
    // 关闭弹窗
    closeDialog() {
      this.$emit("closeDialog1", false);
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-input,
::v-deep .el-select,
::v-deep .el-date-editor {
  width: 100% !important;
}
</style>
