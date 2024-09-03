<template>
  <div class="basicInfo">
    <CardTitle title="活动基本信息"></CardTitle>
    <div class="taskName">
      活动名称:
      <el-select width="800px" v-model="value" placeholder="请选择">
        <el-option
          v-for="item in taskOptions"
          :key="item.id"
          :label="item.trainingName"
          :value="item.id"
        >
        </el-option>
      </el-select>
    </div>
    <div class="divider"></div>
    <!-- <el-divider></el-divider> -->
    <el-descriptions title="">
      <el-descriptions-item label="活动时间">{{
        curRow.createName
      }}</el-descriptions-item>
      <el-descriptions-item label="报名时间"
        >{{ curRow.startTime }} - {{ curRow.endTime }}</el-descriptions-item
      >
      <el-descriptions-item label="组织单位">{{
        curRow.trainingUnitName
      }}</el-descriptions-item>
      <el-descriptions-item label="组织人">{{
        curRow.createName
      }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{
        curRow.createTime
      }}</el-descriptions-item>
      <el-descriptions-item label="审批单位">{{
        curRow.auditor || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批人">{{
        curRow.auditor || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="审批时间">{{
        curRow.auditorTime || "-"
      }}</el-descriptions-item>
      <el-descriptions-item label="是否置顶">{{ isTop }}</el-descriptions-item>

      <el-descriptions-item label="任务介绍">
        {{ curRow.describes }}
      </el-descriptions-item>
    </el-descriptions>

    <div class="activitycon">
      <div class="label">活动内容：</div>

      <div class="text" v-html="curRow.trainingContext"></div>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";

export default {
  name: "",
  components: { CardTitle },
  props: {
    curRow: {},
    options: [],
  },
  data() {
    return {
      taskOptions: this.props.options.length
        ? this.props.options
        : [
            {
              value: "选项1",
              label: "黄金糕",
            },
            {
              value: "选项2",
              label: "双皮奶",
            },
            {
              value: "选项3",
              label: "蚵仔煎",
            },
            {
              value: "选项4",
              label: "龙须面",
            },
            {
              value: "选项5",
              label: "北京烤鸭",
            },
          ],
      value: id ? id : this.props.options?.[0].id || "",
    };
  },
  watch: {},
  computed: {
    id() {
      return this.$route.query.id;
    },
  },

  methods: {},
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  .taskName {
    margin-top: 40px;
    font-size: 15px;
    font-weight: 600;
    color: #606266;
    color: #000;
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
    padding-bottom: 48px;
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
}
</style>
