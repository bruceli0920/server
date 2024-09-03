<template>
  <div class="basicInfo">
    <CardTitle title="活动基本信息"></CardTitle>
    <!-- <div class="errorReason">审批失败原因:</div> -->
    <el-descriptions title="">
      <el-descriptions-item label="活动名称">{{
        curRow.trainingName
      }}</el-descriptions-item>
      <el-descriptions-item label="活动时间">
        {{ formatTime(curRow.startTime) }} 至 {{ formatTime(curRow.endTime) }}
      </el-descriptions-item>
      <el-descriptions-item label="报名截止时间">{{
        formatTime(curRow.expirationTime)
      }}</el-descriptions-item>

      <el-descriptions-item label="组织单位">{{
        curRow.trainingUnitName
      }}</el-descriptions-item>
      <el-descriptions-item label="组织人">{{
        curRow.createName
      }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{
        formatTime(curRow.createTime)
      }}</el-descriptions-item>
      <el-descriptions-item label="审批单位">{{
        curRow.approveUnitName || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批人">{{
        curRow.auditor || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批时间">{{
        formatTime(curRow.createTime)
      }}</el-descriptions-item>

      <!-- <el-descriptions-item label="有无风采"
        >{{curRow.isTopping==1?"否":"是"}}</el-descriptions-item
      > -->
      <el-descriptions-item label="是否置顶">{{ isTop }}</el-descriptions-item>

      <el-descriptions-item label="任务介绍">
        {{ curRow.describes }}
      </el-descriptions-item>
    </el-descriptions>

    <div class="activitycon">
      <div class="label">活动内容：</div>

      <!-- <div class="text" v-html="curRow.trainingContexts"></div> -->
      <EditorVue v-model="curRow.trainingContexts" :readonly="true" />
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import dayjs from "dayjs";
import EditorVue from "@/views/operation/list/editor.vue";
export default {
  name: "",
  components: { CardTitle, EditorVue },
  props: {
    curRow: {},
    title: "",
  },
  data() {
    return { richText: "张aaa" };
  },
  watch: {},
  computed: {
    isTop() {
      return this.curRow.isTopping == 2 ? "否" : "是";
    },
  },

  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD hh:mm") : "-";
      return _time;
    },
    setTaskTime(rowInfo) {
      const { row } = rowInfo;
      const startTime = row.startTime
        ? dayjs(row.startTime).format("YYYY-MM-DD hh:mm")
        : "";
      const endTime = row.endTime
        ? dayjs(row.endTime).format("YYYY-MM-DD hh:mm")
        : "";
      return `${startTime} 至 ${endTime}`;
    },
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  .activitycon {
    display: flex;
    flex-wrap: nowrap;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding-top: 12px;
    padding-bottom: 48px;
    width: calc(100% - 16px);
    ::v-deep .edit-container {
      flex: 1;
    }
    .label {
      // margin-right: 10px;
      width: 70px;
    }
    .text {
      width: calc(100% - 70px);

      font-weight: 400;
      * {
        width: 100% !important;
      }
    }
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
  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    padding-top: 32px !important;
    .el-descriptions-item__label {
      font-weight: 600;
    }

    // .el-descriptions__table {
    //   .el-descriptions-row {
    //     .el-descriptions-item {
    //       height: 44px !important;
    //       line-height: 44px !important;
    //     }
    //   }
    // }
  }
}

p {
  width: 100% !important;
}
</style>
