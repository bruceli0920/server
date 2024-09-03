<template>
  <el-dialog
    title="提示"
    :visible.sync="dialogStatus"
    width="30%"
    :before-close="handleClose"
  >
    <div><i class="el-icon-warning"></i>{{ transmitDialogData.dialogTxt }}</div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" @click="affirm">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  name: "",

  components: {},

  props: {
    dialogStatus: Boolean,
    transmitDialogData: Object,
  },

  data() {
    return {};
  },

  computed: {},

  watch: {},

  created() {},

  mounted() {},

  methods: {
    handleClose() {
      this.$emit("closeDialog");
    },
    // 确认按钮
    affirm() {
      this.$emit("clickAffirm");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";

::v-deep .el-button {
  width: 75px;
}

::v-deep .el-dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

::v-deep .el-icon-warning {
  color: $warningColor;
  font-size: 24px;
  margin-right: 15px;
  transform: translateY(4px);
}
::v-deep .el-dialog__body {
  padding: 0px 20px;
}
::v-deep .el-dialog {
  margin-top: 30vh !important;
}

::v-deep .el-dialog__header {
  text-align: left;
}

::v-deep .el-dialog__header {
  padding: 16px 20px 10px;
}
</style>