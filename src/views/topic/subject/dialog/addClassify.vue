<template>
  <el-dialog
    :title="title[titleData]"
    :visible.sync="dialogVisible"
    width="35%"
    :before-close="closeDialog"
  >
    <el-form
      :model="form"
      :rules="rules"
      ref="ruleForm"
      label-width="130px"
      label-position="left"
    >
      <el-form-item label="课题分类名称：" prop="name">
        <el-input
          v-model="form.name"
          placeholder="请输入名称"
          :disabled="titleData == 2"
        ></el-input>
      </el-form-item>
      <el-form-item label="简介：" prop="describes">
        <el-input
          v-model="form.describes"
          type="textarea"
          :disabled="titleData == 2"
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
import api from "@/api/topic";
import { mapGetters } from "vuex";
export default {
  props: ["detailData", "dialogVisible", "titleData"],
  computed: {
    ...mapGetters(["userName"]),
  },
  watch: {
    userName: {
      handler() {
        return (this.form.createName = this.userName);
      },
      immediate: true,
    },
  },
  data() {
    return {
      durationList: [
        { id: 1, name: "90分钟" },
        { id: 2, name: "60分钟" },
      ],
      title: ["新增课题分类", "修改课题分类", "查看课题分类"],
      form: {
        name: null,
        // duration: null,
        describes: null,
        // status: 1, //1上架 2下架
        createTime: null,
        updateTime: null,
        createName: null,
        updateName: null,
      },
      rules: {
        name: [{ required: true, message: "请输入名称", trigger: "blur" }],
        describes: [{ required: true, message: "请输入简介", trigger: "blur" }],
        status: [
          { required: true, message: "请选择是否上下架", trigger: "change" },
        ],
        duration: [
          { required: true, message: "请填写课时时间", trigger: "change" },
        ],
      },
    };
  },
  mounted() {
    this.echoData();
  },
  methods: {
    //新增题目
    async insertTopic() {
      const { code, msg } = await api.insertTopicType(this.form);
      if (code == 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.detailData) {
        for (const key in this.form) {
          if (Object.hasOwnProperty.call(this.detailData, key)) {
            this.form[key] = this.detailData[key];
            this.form.id = this.detailData.id;
          }
        }
      }
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.detailData ? this.updateTopic() : this.insertTopic(); // 判断是编辑还是新增
        } else {
          return false;
        }
      });
    },

    // 修改
    async updateTopic() {
      this.form.updateName = this.form.createName;
      const { msg, code } = await api.updateTopicType(this.form);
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
      this.$emit("closeDialog", false);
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
.row {
  ::v-deep > .el-form-item__content {
    margin-left: 0px !important;
  }
}
.item {
  ::v-deep .el-input {
    width: 30% !important;
  }
  ::v-deep .el-select-dropdown {
    min-width: 160px !important;
  }
}
</style>
<style lang="scss">
/* switch按钮样式 */
.switch .el-switch__label {
  position: absolute;
  display: none;
  color: #fff !important;
}
/*打开时文字位置设置*/
.switch .el-switch__label--right {
  z-index: 1;
}
/* 调整打开时文字的显示位子 */
.switch .el-switch__label--right span {
  margin-right: 9px;
}
/*关闭时文字位置设置*/
.switch .el-switch__label--left {
  z-index: 1;
}
/* 调整关闭时文字的显示位子 */
.switch .el-switch__label--left span {
  margin-left: 22px;
}
/*显示文字*/
.switch .el-switch__label.is-active {
  display: block;
}
</style>
