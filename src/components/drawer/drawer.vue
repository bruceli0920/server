<template>
  <el-drawer
    @close="handleClose"
    :title="operation.txt"
    size="40%"
    :visible.sync="status"
    :with-header="true"
    :wrapperClosable="false"
  >
    <slot></slot>
  </el-drawer>
</template>

<script>
export default {
  name: "",

  components: {},

  props: {
    drawerStatus: Boolean, // 父元素传递打开弹窗的值
    operation: Object // 弹窗头部
  },

  data() {
    return {
      status: this.drawerStatus
    };
  },

  computed: {},

  watch: {},

  created() {},

  mounted() {},

  methods: {
    handleClose() {
      this.$emit("closeDrawer");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";

::v-deep .el-drawer__header {
  color: $importanceColor;
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  margin-bottom: 20px !important;
}
</style>