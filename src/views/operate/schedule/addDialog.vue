<template>
  <el-dialog
    title="创建排期计划"
    :visible.sync="dialogVisible"
    width="25%"
    :before-close="closeDialog"
  >
    <el-form :model="form" :rules="rules" ref="ruleForm" label-width="80px">
      <el-form-item label="排期名称" prop="scheduleName">
        <el-input
          v-model="form.scheduleName"
          placeholder="请输入排期名称"
        ></el-input>
      </el-form-item>
      <el-form-item label="申请单位" prop="company">
        <el-input v-model="form.company" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item label="申请人" prop="createName">
        <el-input v-model="form.createName" placeholder="请输入名称"></el-input>
      </el-form-item>

      <el-form-item label="申请时间" prop="value">
        <el-date-picker
          v-model="form.value"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          @change="hanelChange"
          :picker-options="pickerOptions"
        ></el-date-picker>
      </el-form-item>
      <el-form-item label="申请目的">
        <el-input type="textarea" v-model="form.scheduleDescription"></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/schedule";
export default {
  props: ["dialogVisible", "platform"],
  data() {
    return {
      scheduleList: [], // 排期列表
      form: {
        company: "",
        scheduleDescription: null, // 排期
        effectTime: null, // 生效时间
        expireTime: null, // 失效时间
        value: null,
        platform: null,
        createId: null, //申请人id
        scheduleName: null,
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        },
      },
      pageNum: 1,
      rules: {
        company: [
          { required: true, message: "请输入单位名称", trigger: "blur" },
        ],
        createName: [
          { required: true, message: "请输入申请人名称", trigger: "blur" },
        ],
        scheduleName: [
          { required: true, message: "请输入排期名称", trigger: "blur" },
        ],
      },
    };
  },
  mounted() {
    this.form.platform = this.platform;
  },
  methods: {
    hanelChange() {
      this.form.effectTime = this.form.value[0];
      this.form.expireTime = this.form.value[1];
    },

    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addSchedule();
        } else {
          return false;
        }
      });
    },
    // 新增群组
    async addSchedule() {
      const { value, ...data } = this.form;
      const { msg, code } = await api.addSchedule(data);
      if (code === 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    // 关闭弹窗
    closeDialog() {
      this.$refs["ruleForm"].resetFields();
      this.$emit("closeDialog");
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
