<template>
  <div class="basicInfo">
    <div class="wrapper">
      <CardTitle title="活动基本信息" />
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>

    <!-- <div class="taskName">
      活动名称:
      <el-select v-model="value" placeholder="请选择">
        <el-option
          v-for="item in taskOptions"
          :key="item.id"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </div> -->
    <!-- <div class="divider" /> -->
    <!-- <el-divider></el-divider> -->
    <el-collapse v-model="activeNames" @change="handleChange">
      <el-collapse-item :title="'查看更多信息'" name="1">
        <template slot="title">
          <div class="taskName">
            <div class="task-name-label">活动名称：</div>
            <div class="task-name-value">{{ activityInfo.trainingName || '--' }}</div>
          </div>
        </template>
        <el-descriptions title="">
          <el-descriptions-item
            label="活动时间"
          >{{ formatDate(activityInfo.startTime) }} 至
            {{ formatDate(activityInfo.endTime) }}</el-descriptions-item>
          <el-descriptions-item
            label="报名截止时间"
          >{{ formatTimee(activityInfo.registrationStartTime) }} 至 {{ formatTimee(activityInfo.expirationTime) }}
          </el-descriptions-item>
          <el-descriptions-item label="组织单位">{{
            activityInfo.trainingUnitName
          }}</el-descriptions-item>
          <el-descriptions-item label="组织人">{{
            activityInfo.createName
          }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{
            formatTimee(activityInfo.createTime)
          }}</el-descriptions-item>
          <el-descriptions-item label="审批单位">{{
            activityInfo.approveUnitName || "-"
          }}</el-descriptions-item>
          <el-descriptions-item label="审批人">{{
            activityInfo.auditor || "-"
          }}</el-descriptions-item>
          <el-descriptions-item label="审批时间">{{
            formatTimee(activityInfo.auditorTime) || "-"
          }}</el-descriptions-item>
          <!-- <el-descriptions-item label="是否置顶">{{ isTop }}</el-descriptions-item> -->

          <!-- <el-descriptions-item label="活动介绍">
        {{ activityInfo.describes }}
      </el-descriptions-item> -->
        </el-descriptions>
        <div class="activitycon">
          <div class="label">活动介绍：</div>

          <div class="text" v-html="activityInfo.describes" />
        </div>
      </el-collapse-item>
    </el-collapse>

  </div>
</template>

<script>
import CardTitle from '../CardTitle.vue'
import dayjs from 'dayjs'
import { setTaskTime, formatTimee } from '@/utils/index'

export default {
  name: '',
  components: { CardTitle },
  props: {
    activityInfo: {},
    optionList: { type: Array, default: () => [] }
  },
  data() {
    return {
      setTaskTime,
      formatTimee,
      taskOptions: [
        {
          value: '选项1',
          label: '黄金糕'
        }
      ],
      value: +this.$route.query.id || '',
      activeNames: 1,
      taskName: ''
    }
  },
  computed: {
    id() {
      return +this.$route.query.id
    }
  },
  watch: {
    optionList: {
      handler(nVal) {
        if (nVal && nVal?.length) {
          this.taskOptions = nVal
          this.value = +this.$route.query.id || nVal?.[0]?.value
        }
      },
      immediate: true
    },

    value: {
      handler(nVal) {
        if (nVal) {
          // this.$nextTick(() => {
          //   this.$emit("fetchInfos", nVal);
          // });
          this.$emit('fetchInfos', nVal)
        }
      },
      immediate: true
    }
  },
  mounted() {

  },

  methods: {
    handleBack() {
      this.$router.push('/sxfwdt/sxkztList')
      // this.$router.go(-1)
    },
    formatDate(val) {
      if (val) {
        return dayjs(val).format('YYYY-MM-DD')
      }
      return '--'
    },
    handleChange() {}
  }
}
</script>

<style lang="scss" scoped>
.basicInfo {
  .taskName {
    margin-top: 16px;
    margin-bottom: 16px;
    font-size: 15px;
    font-weight: 600;
    color: #606266;
    color: #000;
    width: 800px;
    ::v-deep .el-select {
      width: 90%;
    }
    display: flex;
    .task-name-label {

    }
    .task-name-value {

    }
  }

  .divider {
    border-top: 1px solid #f3f1f1; /* 分割线的颜色和宽度 */
    margin: 16px 0; /* 分割线的上下外边距 */
  }
  .activitycon {
    display: flex;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding-bottom: 24px;
    .label {
      // margin-right: 10px;
      white-space: nowrap;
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

  .wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }
  .title-button {
    color: #09b28e;
    font-size: 18px;
    cursor: pointer;
  }
  ::v-deep .el-descriptions-item__cell {
    height: 44px;
  }
  ::v-deep .el-descriptions-item__container .el-descriptions-item__content {
    overflow: hidden;
    white-space: pre-wrap;
  }
}
</style>
