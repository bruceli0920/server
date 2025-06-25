<template>
  <div class="effect-analysis">
    <div class="group-title">成效分析</div>
    <!-- 卡片列表 -->
    <el-row v-loading="detailLoading" class="card-list">
      <card-item :background-color="'#2a90be'" :title="'累计参与实训活动人数'" :count="`${totalPeopleNum}人`">
        <template v-slot:cardIcon>
          <svg-icon
            class="card-icon"
            icon-class="peopleNumber"
          />
        </template>
      </card-item>
      <card-item :background-color="'#f4a944'" :title="'累计创建实训活动数'" :count="`${totalTrainingNum}次`">
        <template v-slot:cardIcon>
          <svg-icon
            class="card-icon"
            icon-class="activityNumber"
          />
        </template>
      </card-item>
      <card-item :background-color="'#28b34e'" :title="'累计创建实训课题数'" :count="`${totalTopicNum}个`">
        <template v-slot:cardIcon>
          <svg-icon
            class="card-icon"
            icon-class="topicNumber"
          />
        </template>
      </card-item>
    </el-row>
    <!-- 图表列表 -->
    <el-row v-loading="detailLoading" class="card-list">
      <div class="list-item">
        <base-chart
          :id="'999999999'"
          :options="chartOptionsTopicType"
          class="pie-chart"
        />
        <div class="chart-title">实训课题类别分布</div>
      </div>
      <div class="list-item">
        <base-chart
          :id="'999999999rr'"
          :options="chartOptionsTopicPlatform"
          class="pie-chart"
        />
        <div class="chart-title">实训课题所属云平台分布</div>
      </div>
      <div class="list-item">
        <div class="item-operate">运营类：{{ chartOptionsTopicCategory.operationValue }}</div>
        <div class="item-dev">运维类：{{ chartOptionsTopicCategory.devopsValue }}</div>
        <div class="chart-title">实训课题实验类别分布</div>
      </div>
    </el-row>
    <div class="group-title">实训活动</div>
    <el-row class="table-list">
      <!-- 查询条件 -->
      <div class="search-form">
        <!-- <el-dropdown trigger="click" @command="handleCommand">
          <div class="dropdown-link">
            <span class="dropdown-text">{{ dropdownLabel }}</span><i class="el-icon-arrow-down el-icon--right" />
          </div>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item v-for="item in dropdownOptions" :key="item.value" :command="item">{{ item.label }}</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
        <el-radio-group v-model="platform" size="small" class="search-form-item" @input="handleTabClick">
          <el-radio-button v-for="btn in platformOptions" :key="btn.value" :label="btn.value">{{ btn.label }}</el-radio-button>
        </el-radio-group> -->
      </div>
      <div class="table-info">
        <div v-loading="tableLoading" class="table-info-base">
          <div class="table-title">
            <el-select v-model="activityValue" placeholder="请选择" @change="handleSelectChange">
              <el-option
                v-for="item in dropdownOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="content">
            <div class="content-item">考试培训时间：{{ tableInfo.startTime || '' }}</div>
            <div class="content-item">参与单位数量：{{ tableInfo.participatingUnitsNum || 0 }}</div>
            <div class="content-item">参与考试/培训人数：{{ tableInfo.candidateNum || 0 }}</div>
            <div class="content-item">考试培训地点：{{ tableInfo.examLocation || '' }}</div>
            <!-- <div class="content-item">考试/培训时长：{{ tableInfo.participatingUnitsNum || '' }}</div> -->
            <div class="content-item">考试/培训主办单位：{{ tableInfo.createName || '' }}</div>
            <div class="content-item">
              <div class="item-desc">
                考试/培训活动简介：{{ tableInfo.describes || '' }}
              </div>
            </div>
          </div>
        </div>
        <div v-loading="chartLoading" class="table-info-score">
          <div class="score-title">
            考试分数段人数分布状况：
            <el-button type="primary" @click="handleClick">导出</el-button>
          </div>
          <div class="table-info-chart">
            <div class="title">
              <el-select v-model="topicValue" placeholder="请选择" @change="handleSelectChange">
                <el-option
                  v-for="item in topicOptions"
                  :key="item.topicId"
                  :label="item.topicName"
                  :value="item.topicId"
                />
              </el-select>
            </div>
            <base-chart
              :id="'999999999ryyyyr'"
              :options="chartOptionsScore"
              class="pie-chart"
            />
          </div>
        </div>
      </div>
    </el-row>
  </div>
</template>

<script>
import CardItem from './card-item.vue'
import BaseChart from '@/components/base-chart'
import {
  getEffectivenessAnalysisDetail,
  getEffectivenessTrainings,
  getEffectivenessTrainingDetail,
  getEffectivenessTopics,
  exportEffectivenessTopic
} from '@/api/analysis.js'
import _ from 'lodash'
import { puclicDownloadExcel } from '@/api/public'

export default {
  name: 'EffectAnalysis',
  components: {
    CardItem,
    BaseChart
  },
  data() {
    return {
      detailLoading: false,
      tableLoading: false,
      totalPeopleNum: 0, // 人员数量
      totalTrainingNum: 0, // 活动数量
      totalTopicNum: 0, // 课题数量
      chartOptions: {
        tooltip: {
          trigger: 'item'
        },
        series: [
          {
            name: '实训课题',
            type: 'pie',
            radius: '50%',
            data: [
              { value: 1048, name: '实操培训' },
              { value: 735, name: '故障注入' },
              { value: 580, name: '技能比武' }
            ],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
            label: {
              show: true,
              position: 'inside',
              formatter: '{b}: \n{d}%'
            }
          }
        ]
      },
      chartOptionsTopicType: {}, // 课题类型分布
      chartOptionsTopicPlatform: {}, // 课题云平台分布
      // 课题实验类别分布
      chartOptionsTopicCategory: {
        operationValue: '', // 运营占比
        devopsValue: '' // 运维占比
      },
      dropdownLabel: '请选择活动',
      activityValue: '', // 活动名称
      topicValue: '', // 课题名称
      dropdownOptions: [
        // { value: '111', label: '2024年8月实训活动' },
        // { value: '222', label: '2024年10月实训活动' },
        // { value: '333', label: '2024年12月实训活动' }
      ],
      platform: '', // 云平台
      platformOptions: [
        {
          value: '',
          label: '全部云平台'
        },
        {
          value: 1,
          label: '国网云(阿里)'
        },
        {
          value: 2,
          label: '国网云(华为)'
        }
      ],
      tableInfo: {},
      chartOptionsScore: {},
      topicOptions: [],
      chartLoading: false
    }
  },
  watch: {
    activityValue: {
      handler(nVal, oVal) {
        this.initTableInfo()
        getEffectivenessTopics({ trainingId: this.activityValue }).then(res => {
          this.topicOptions = res?.data || []
          this.topicValue = this.topicOptions?.[0]?.topicId || ''
        })
      }
    },
    topicValue: {
      handler(nVal, oVal) {
        this.initChartInfo()
      }
    }
  },
  created() {
    this.detailLoading = true
    this.tableLoading = true
    this.chartLoading = true
  },
  mounted() {
    this.initData()
  },
  methods: {
    initData() {
      // 获取成效分析信息
      getEffectivenessAnalysisDetail().then(res => {
        if (res.code === 200) {
          this.totalPeopleNum = res?.data?.totalPeopleNum ?? 0 // 人员数量
          this.totalTrainingNum = res?.data?.totalTrainingNum ?? 0 // 活动数量
          this.totalTopicNum = res?.data?.totalTopicNum ?? 0 // 课题数量
          // 课题类型分布
          this.chartOptionsTopicType = _.cloneDeep(this.chartOptions)
          this.chartOptionsTopicType.series[0].data = (res?.data?.topicTypeDistributionVoList || []).map(v => {
            return { value: Number(v.ratio), name: v.typeName || '' }
          }).filter(v => v.value)
          // 课题云平台分布
          this.chartOptionsTopicPlatform = _.cloneDeep(this.chartOptions)
          this.chartOptionsTopicPlatform.series[0].data = (res?.data?.topicPlatformDistributionVoList || []).map(v => {
            return { value: Number(v.ratio), name: v.typeName || '' }
          }).filter(v => v.value)
          this.chartOptionsTopicPlatform.series[0].name = '云平台'
          // 课题实验类别分布
          const total = (res?.data?.topicCategoryDistributionVoList || []).reduce((sum, item) => sum + Number(item.ratio), 0);
          (res?.data?.topicCategoryDistributionVoList || []).forEach(v => {
            if (Number(v.type) === 1) {
              this.chartOptionsTopicCategory.operationValue = (Number(v.ratio) * 100 / total).toFixed(2) + '%' // 运营占比
            }
            if (Number(v.type) === 2) {
              this.chartOptionsTopicCategory.devopsValue = (Number(v.ratio) * 100 / total).toFixed(2) + '%' // 运维占比
            }
          })
        }
      }).finally(() => {
        this.detailLoading = false
      })
      // 获取活动列表
      getEffectivenessTrainings().then(async res => {
        if (res.code === 200) {
          this.dropdownOptions = (res.data || []).map(v => {
            return { value: v.trainingId, label: v.trainingName }
          })
          this.activityValue = this.dropdownOptions?.[0]?.value || ''
          this.dropdownLabel = this.dropdownOptions?.[0]?.label || '请选择活动'
        }
      })
    },
    initTableInfo() {
      this.tableLoading = true
      getEffectivenessTrainingDetail({ trainingId: this.activityValue, topicId: '' }).then(res => {
        if (res.code === 200) {
          this.tableInfo = res.data
          // this.chartOptionsScore = _.cloneDeep(this.chartOptions)
          // this.chartOptionsScore.series[0].data = (res?.data?.scoreDistributionVos || []).map(v => {
          //   return { value: Number(v.proportion), name: v.scoreRange || '' }
          // }).filter(v => v.value)
          // this.chartOptionsScore.series[0].name = '分数划分'
        }
      }).finally(() => {
        this.tableLoading = false
      })
    },
    initChartInfo() {
      this.chartLoading = true
      getEffectivenessTrainingDetail({ trainingId: this.activityValue, topicId: this.topicValue }).then(res => {
        if (res.code === 200) {
          // this.tableInfo = res.data
          this.chartOptionsScore = _.cloneDeep(this.chartOptions)
          this.chartOptionsScore.series[0].data = (res?.data?.scoreDistributionVos || []).map(v => {
            return { value: Number(v.proportion), name: v.scoreRange || '' }
          }).filter(v => v.value)
          this.chartOptionsScore.series[0].name = '分数划分'
        }
      }).finally(() => {
        this.chartLoading = false
      })
    },
    handleCommand(item) {
      this.dropdownLabel = item.label
      this.activityValue = item.value
      this.initTableInfo()
    },
    handleSelectChange() {
      // this.initTableInfo()
    },
    handleTabClick() {
      // this.initTableInfo()
    },
    handleClick() {
      console.log('999')
      exportEffectivenessTopic({
        trainingId: this.activityValue,
        topicId: this.topicValue
      }).then(res => {
        const { data, fileName } = res
        if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
        puclicDownloadExcel(data, fileName)
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.effect-analysis {
    padding: 16px;
    background-color: #ffffff;
    height: calc(100% - 32px);
    overflow: auto;
    .group-title {
      height: 36px;
      line-height: 36px;
      margin-bottom: 12px;
      margin-left: 8px;
      position: relative;
      &::before {
        content: ' ';
        position: absolute;
        top: 8px;
        left: -10px;
        width: 6px;
        height: 18px;
        border-radius: 2px;
        background-color: #09b28e;
      }
    }
    .card-list {
      display: flex;
      margin-bottom: 20px;
      padding: 0 12px;
      .card-icon {
        color: #000000;
        width: 44px;
        height: 44px;
      }
    }
    .list-item {
      position: relative;
      width: 360px;
      min-width: 360px;
      margin-right: 20px;
      border-radius: 4px;
      .item-operate {
        position: absolute;
        right: 0;
        top: 80px;
        width: 220px;
        height: 110px;
        background-color: #01bfbf;
        text-align: center;
        color: #ffffff;
        padding-top: 30px;
        &:hover {
          scale: 1.02;
          box-shadow: -2px 2px 3px rgba(0,0,0,.3);
        }
      }
      .item-dev {
        position: absolute;
        right: 60px;
        top: 150px;
        width: 220px;
        height: 110px;
        background-color: #f59b23;
        color: #ffffff;
        line-height: 110px;
        padding-left: 30px;
        z-index: 9;
        &:hover {
          scale: 1.02;
          box-shadow: -2px 2px 10px rgba(0,0,0,.3);
        }
      }
    }
    .pie-chart {
      height: 360px;
      width: 360px;
    }
    .chart-title {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 36px;
      line-height: 36px;
      text-align: center;
    }
    .table-list {
      padding: 0 12px;
      .search-form {
        display: flex;
        justify-content: flex-end;
        .dropdown-link {
          width: 160px;
          color: #409eff;
          cursor: pointer;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          .dropdown-text {
            flex: 1;
            flex-shrink: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: right;
            white-space: nowrap;
          }
        }
        .search-form-item {
          margin-left: 60px;
        }
        .title {
          height: 30px;
          line-height: 30px;
          width: 51%;
        }
      }
      .table-info {
        display: flex;
        .table-info-base {
          padding: 8px;
          margin-right: 45px;
          margin-top: 36px;
          .table-title {
            border: 1px solid #09B28E;
            border-bottom: none;
            ::v-deep .el-select {
              width: 100%;
            }
            ::v-deep .el-input__inner {
              border: none;
              text-align: center;
            }
          }
          .content {
            width: 701px;
            border-top: 1px solid #09B28E;
            border-left: 1px solid #09B28E;
            height: 221px;
            display: flex;
            flex-direction: column;
            flex-wrap: wrap;
            .content-item {
              width: 350px;
              height: 44px;
              line-height: 44px;
              border-bottom: 1px solid #09B28E;
              border-right: 1px solid #09B28E;
              padding: 0 8px;
              font-size: 14px;
              .item-desc {
                width: 100%;
                line-height: 24px;
                padding: 8px 0;
                overflow: auto;
                height: 100%;
              }
              &:last-child {
                flex: 1;
                padding: 4px 4px 4px 8px;
              }
            }
          }
        }
        .table-info-score{
          width: 360px;
          margin-left: 40px;
          .score-title {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            ::v-deep .el-button {
              height: 28px;
              padding: 0 26px;
            }
          }
          .table-info-chart {
            position: relative;
            width: 360px;
            border: 1px solid #09B28E;
            .title {
              position: absolute;
              top: 0;
              width: 100%;
              height: 36px;
              line-height: 36px;
              outline: 1px solid #09B28E;
              z-index: 9;
              ::v-deep .el-select {
                width: 100%;
              }
              ::v-deep .el-input__inner {
                border: none;
                text-align: center;
              }
            }
          }
        }
      }
    }
}
</style>
