<template>
  <div class="basicInfo">
    <div class="taskName">
      <!-- 活动名称: <span>{{ activityInfo.trainingName ||''}}</span> -->
      <!-- <el-select v-model="value" placeholder="请选择">
        <el-option
          v-for="item in taskOptions"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select> -->
    </div>
    <div class="divider"></div>
    <!-- <el-divider></el-divider> -->
    <CardTitle title="活动基本信息"></CardTitle>
    <el-descriptions title="">
      <el-descriptions-item label="组织单位">{{
        activityInfo.trainingUnitName || "-"
      }}</el-descriptions-item>

      <el-descriptions-item label="组织人">{{
        activityInfo.createName || "-"
      }}</el-descriptions-item>

      <el-descriptions-item label="组织时间">{{
        formatTimee(activityInfo.createTime) || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批单位">{{
        activityInfo.approveUnitName || "-"
      }}</el-descriptions-item>

      <el-descriptions-item label="审批人">{{
        activityInfo.auditor || "-"
      }}</el-descriptions-item>

      <el-descriptions-item label="活动时间"
        >{{ formatTimee(activityInfo.startTime) }} -
        {{ formatTimee(activityInfo.endTime) }}</el-descriptions-item
      >
      <!-- <el-descriptions-item label="报名时间"
        >{{ activityInfo.startTime }} -
        {{ activityInfo.endTime }}</el-descriptions-item
      > -->
      <!-- <el-descriptions-item label="组织人">{{
        activityInfo.createName
      }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{
        activityInfo.createTime
      }}</el-descriptions-item>
      <el-descriptions-item label="审批单位">{{
        activityInfo.approveUnitName || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批人">{{
        activityInfo.auditor || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批时间">{{
        activityInfo.auditorTime || "-"
      }}</el-descriptions-item> -->
      <!-- <el-descriptions-item label="是否置顶">{{ isTop }}</el-descriptions-item> -->

      <!-- <el-descriptions-item label="任务介绍">
        {{ activityInfo.describes }}
      </el-descriptions-item> -->
    </el-descriptions>

    <div class="activitycon">
      <div class="label">活动介绍：</div>

      <div class="text" v-html="activityInfo.describes"></div>
    </div>
    <div class="divider"></div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { formatTimee } from "@/utils/index";
export default {
  name: "",
  components: { CardTitle },
  props: {
    activityInfo: {},
    optionList: { type: Array, default: () => [] },
  },
  data() {
    return {
      formatTimee,
      taskOptions: [],
      value: "",
    };
  },
  watch: {
    optionList: {
      handler(nVal) {
        if (nVal && nVal?.length) {
          this.taskOptions = nVal;
          this.value = this.$route.query.trainingId || nVal?.[0]?.value;
          this.value = Number(this.value);
        }
      },
      immediate: true,
    },

    value: {
      handler(nVal) {
        if (nVal) {
          this.$emit("fetchInfos", nVal);
        }
      },
      immediate: true,
    },
  },
  computed: {},

  methods: {},
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  .taskName {
    // margin-top: 40px;
    font-size: 15px;
    font-weight: 600;
    color: #606266;
    color: #000;
    span {
      padding-left: 8px;
      font-weight: 400;
    }
  }

  .divider {
    border-top: 1px solid #f3f1f1; /* 分割线的颜色和宽度 */
    margin: 20px 0 0px; /* 分割线的上下外边距 */
  }
  .activitycon {
    display: flex;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    // padding-bottom: 48px;
    .label {
      // margin-right: 10px;
    }
    .text {
      font-weight: 400;
    }
  }
  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    // padding-top: 20px !important;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
  ::v-deep .el-descriptions :not(.is-bordered) .el-descriptions-item__cell {
    height: 44px;
  }
}
</style>
