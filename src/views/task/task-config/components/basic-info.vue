<template>
  <div class="basic-info">
    <div v-if="title" class="basic-info-title">
      <div>{{ title }}</div>
      <div v-if="showClose" class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <div class="basic-info-content">
      <el-descriptions title="">
        <el-descriptions-item
          v-for="item in fields"
          :key="item.prop"
          :label="item.label"
          :span="item.span"
        >
          <slot v-if="item.slotName" :name="item.slotName" :data="item"></slot>
          <template v-else>{{ data[item.prop] }}</template>
        </el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script>
export default {
  name: "BasicInfo",
  props: {
    title: {
      type: String,
      default: "",
    },
    data: {
      type: Object,
      default: null,
    },
    fields: {
      type: Array,
      default: () => [],
    },
    showClose: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {};
  },
  methods: {
    handleBack() {
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.basic-info {
  .basic-info-title {
    height: 44px;
    line-height: 44px;
    font-size: 18px;
    font-weight: bolder;
    display: flex;
    justify-content: space-between;
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }
  .basic-info-content {
    padding: 16px;
    background-color: #ffffff;
  }
  ::v-deep .el-descriptions-item__container .el-descriptions-item__content {
    white-space: pre-wrap;
    line-height: 20px;
    margin-right: 8px;
  }
  ::v-deep .el-descriptions-item__container {
    align-items: baseline;
  }
  ::v-deep
    .el-descriptions__body
    .el-descriptions__table
    .el-descriptions-item__cell {
    height: 44px !important;
    line-height: 44px !important;
  }
  ::v-deep .el-descriptions :not(.is-bordered) .el-descriptions-item__cell {
    padding-bottom: 0;
  }
}
</style>