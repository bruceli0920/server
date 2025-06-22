<template>
  <el-dialog append-to-body title="观赛台详情" :fullscreen="true" :modal="false" :visible.sync="dialogVisible" :custom-class="['court-detail', showBgImg ? 'body-img' : '']" center :show-close="false" @close="handleClose">
    <template #title>
      <div class="dialog-title">
        <div class="custom-title">{{ data.trainingName }}</div>
        <div class="title-button" @click="dialogVisible = false">
          <i class="el-icon-arrow-left" />返回
        </div>
      </div>
    </template>
    <div class="main">
      <div class="main-left">
        <div class="main-left-header">
          <!-- <el-button class="btn-item" :class="{actived: selectBtnType === 1}" @click="selectBtnType = 1">堡垒机</el-button>
          <el-button class="btn-item" :class="{actived: selectBtnType === 2}" @click="selectBtnType = 2">操作桌面</el-button> -->
          <el-button class="btn-item" type="primary" @click="handleRefresh">刷新</el-button>
        </div>
        <div v-if="selectBtnType === 1" class="main-left-content">
          <iframe
            v-if="detailInfo.url"
            class="content-iframe"
            :src="detailInfo.url"
            allowfullscreen
            webkitallowfullscreen
            mozallowfullscreen
          />
          <div v-else class="content-empty">
            暂无视频
          </div>
        </div>
        <div v-if="selectBtnType === 2" class="main-left-content">
          <div v-if="isPlayerError" class="player-error" @click="handleReload">取流失败，请稍后再试</div>
          <MediaPlayer
            v-if="detailInfo.desktopUrl"
            id="videoPlayer"
            ref="MediaPlayerRef"
            :config="{controls: true}"
            :src="detailInfo.desktopUrl"
            @on-error="handlePlayerError"
          />
          <!-- <MediaPlayer
            v-if="true"
            id="videoPlayer"
            ref="MediaPlayerRef"
            :config="{fluid: true}"
            src="/live/al-tuandui-001/index.m3u8"
            @on-error="handlePlayerError"
          /> -->
          <div v-else class="content-empty">
            暂无视频
          </div>
        </div>
      </div>
      <div class="main-right">
        <!-- 基本信息 -->
        <template v-for="item,index in detailList">
          <div v-if="item.key === 'baseInfo'" :key="item.refreshKey" class="item-info" :class="[`item-info-${rightInfoLength}`, `basic-info-${rightInfoLength}`]">
            <div class="info-title">人员信息</div>
            <div class="info-content">
              <el-row class="list-item-row">
                <el-col class="list-item-col">{{ item.data.unitName || '--' }}/{{ item.data.userName || '--' }}</el-col>
              </el-row>
              <el-row class="list-item-row">
                <div class="list-item-col width-1">课题名称：{{ item.data.topicName }}</div>
              </el-row>
              <el-row class="list-item-row">
                <el-col :span="8" class="list-item-col">
                  <div class="label">耗时</div>
                  <div class="value">{{ currentTotalTime }}</div>
                </el-col>
                <el-col :span="8" class="list-item-col">
                  <div class="label">预计耗时</div>
                  <div class="value">{{ item.data.totalTime || '--' }}分钟</div>
                </el-col>
                <!-- <el-col :span="8" class="list-item-col">
                                    <div class="label">得分</div>
                                    <div class="value">{{ item.data.studentScore || '--'}}分钟</div>
                                </el-col> -->
                <el-col :span="8" class="list-item-col">
                  <div class="label">状态</div>
                  <div class="value">{{ item.data.statusName || '--' }}</div>
                </el-col>
              </el-row>
              <el-row class="list-item-row">
                <el-progress
                  type="line"
                  :percentage="Number(item.data.schedule || 0)"
                  :stroke-width="35"
                  :text-inside="true"
                  color="#09B28E"
                  define-back-color="#999999"
                  text-color="#ffffff"
                  stroke-linecap="square"
                  style="width:100%;"
                  :format="(percentage) => `答题进度：${percentage}%`"
                />
              </el-row>
            </div>
          </div>
          <!-- 场景信息 -->
          <div v-else-if="item.key === 'sceneInfo'" :key="item.refreshKey" class="item-info" :class="[`item-info-${rightInfoLength}`, `scene-info-${rightInfoLength}`]">
            <div class="info-title">运营场景</div>
            <div class="info-content">
              <!-- sceneStatusCode 0-未开始 1-进行中 2-已完成 -->
              <div v-for="scene,sceneIndex in item.data" :key="scene.sceneId" class="scene-list" :class="[`scene-list-${scene.sceneStatusCode}`]">
                <div class="scnen-name">{{ `场景${sceneIndex + 1}：${scene.sceneName}` }}</div>
                <div>{{ scene.sceneStatus }}</div>
              </div>
            </div>
          </div>
          <!-- 故障信息 -->
          <div v-else-if="item.key === 'faultInfo'" :key="item.refreshKey" class="item-info" :class="[`item-info-${rightInfoLength}`, `fault-info-${rightInfoLength}`]">
            <div class="info-title">故障场景</div>
            <div class="info-content">
              <template v-for="card in item.cardList">
                <div
                  :id="card.key"
                  :key="card.key"
                  class="index-card"
                  :class="[`card-status-${card.status}`]"
                >
                  <div class="index-card-left" :class="[`card-status-${card.status}`]">{{ card.statusStr }}</div>
                  <div class="index-card-right">
                    <div class="index-item" :class="[`card-status-${card.status}`]">
                      正常主机：{{ card.normalCount || 0 }}
                    </div>
                    <div class="index-item" :class="[`card-status-${card.status}`]">
                      异常主机：{{ card.errorCount || 0 }}
                    </div>
                    <div class="index-item" :class="[`card-status-${card.status}`]">
                      总数：{{ card.total || 0 }}
                    </div>
                  </div>
                </div>
              </template>
              <template v-for="chart in item.data">
                <line-chart
                  :id="chart.key"
                  :key="chart.key"
                  :options="chart"
                  class="info-content-chart"
                />
              </template>
            </div>
          </div>
        </template>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { queryUserCourtDetail, queryIndexApi } from '@/api/task'
import LineChart from '@/components/line-chart'
import MediaPlayer from '@/views/components/media-player'
import dayjs from 'dayjs'
import _ from 'lodash'

const lineColor = [
  '#09b28e',
  '#89B074',
  '#E3B953',
  '#86CEDE',
  '#E1884C',
  '#D2574A',
  '#3978BB',
  '#7C3F3F'
]
export default {
  name: 'ViewCourtDetail',
  components: { LineChart, MediaPlayer },
  props: {
    value: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    },
    showBgImg: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogVisible: false,
      detailList: [
        // { key: 'baseInfo', data: {}},
        // { key: 'sceneInfo', data: {}},
        // { key: 'faultInfo', data: {}},
      ],
      detailInfo: {},
      chartOptions: {
        title: {
          text: '',
          show: true,
          textStyle: {
            fontWeight: 'normal',
            color: '#ffffff',
            fontSize: 16,
            top: 16
          }
        },
        // grid: {
        //     left: '16px',  // 距离左边的距离可以是百分比或者像素值
        //     right: '16px', // 距离右边的距离
        //     top: '16px',   // 距离顶部的距离
        //     bottom: '24px' // 距离底部的距离
        // },
        // 图例说明
        legend: {
          orient: 'horizontal',
          x: 'right',
          // y: 'top',
          itemGap: 4,
          // itemHeight: 4,
          data: []
        },
        xAxis: {
          type: 'category',
          boundaryGap: true,
          gridIndex: 0,
          axisLabel: {
            rotate: 60
          },
          axisLine: {
            show: false
          },
          splitLine: {
            show: true,
            lineStyle: {
              type: 'dashed',
              opacity: 0.45
            }
          },
          axisTick: {
            show: false
          },
          data: []
        },
        yAxis: {
          type: 'value',
          splitLine: {
            show: true,
            lineStyle: {
              type: 'dashed',
              opacity: 0.45
            }
          },
          min: 0,
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          }
        },
        series: [
          {
            data: [],
            type: 'line',
            showSymbol: false,
            name: '', // 对应图例名称
            emphasis: {
              disabled: true,
              focus: 'none'
            },
            itemStyle: {
              color: '#09b28e'
            },
            areaStyle: {
              color: '#09b28e'
            },
            lineStyle: {
              with: 2,
              type: 'solid',
              color: '#09b28e'
            }
          }
        ],
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: `{b0},{c0}`
        }
      },
      setIntervalNum: null,
      currentTotalTime: '00:00:00',
      intervalTimeCount: null,
      tiemOutNum: null,
      selectBtnType: 1,
      isPlayerError: false
    }
  },
  computed: {
    rightInfoLength() {
      return this.detailList.length
    }
  },
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal
      },
      immediate: true
    }
  },
  mounted() {
    this.initData()
  },
  beforeDestroy() {
    if (this.setIntervalNum) {
      clearInterval(this.setIntervalNum)
    }
    if (this.intervalTimeCount) {
      clearInterval(this.intervalTimeCount)
    }
    if (this.tiemOutNum) {
      clearTimeout(this.tiemOutNum)
    }
  },
  methods: {
    initData() {
      this.detailList = []
      const { data } = this
      const params = {
        trainingId: data.trainingId || '',
        topicId: data.topicId || '',
        userId: data.userId || ''
        // trainingId: 198,
        // topicId: 291,
        // userId: 124
      }
      queryUserCourtDetail(params).then(res => {
        if (res.code === 200) {
          this.detailInfo = res.data
          // 设置基本信息
          this.detailList.push({ key: 'baseInfo', data: res.data, refreshKey: this.$uuid() })
          // 设置场景信息
          if (res.data?.sceneList && res.data?.sceneList.length) {
            this.detailList.push({ key: 'sceneInfo', data: res.data?.sceneList, refreshKey: this.$uuid() })
          }
          // 设置折线图
          if (res.data?.lineCharts && res.data?.lineCharts?.length) {
            // const chartsData = [
            //     {
            //         title: 'CPU使用率（%）',
            //         unit: '%',
            //         data: [
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //             { datetime: '2024-04-19 12:20:20', value: 100, values: [100, 100]},
            //         ]
            //     }
            // ]
            const chartList = res.data?.lineCharts.map(v => {
              const chartOptions = _.cloneDeep(this.chartOptions)
              chartOptions.key = this.$uuid()
              chartOptions.title.text = v.title
              //   platform 1-阿里 2-华为
              if (res.data?.platform == 2) {
                // 华为返回图图表数据
                chartOptions.xAxis.data = []
                chartOptions.series = []
                chartOptions.legend.data = []
                v.data.forEach(d => {
                  const formatTime = d.datetime ? dayjs(d.datetime).format('HH:mm') : '00:00'
                  chartOptions.xAxis.data.push(formatTime)
                  d.charts?.forEach((v, index) => {
                    if (chartOptions.series[index]) {
                      chartOptions.series[index].data.push(v.value)
                    } else {
                      const seriesItem = _.cloneDeep(this.chartOptions.series[0]) // 指标数据设置
                      // 设置图例
                      const legendItem = {
                        name: v.key,
                        icon: 'circle',
                        textStyle: {
                          color: lineColor[index],
                          fontSize: '10px'
                        },
                        itemHeight: 1
                      }
                      chartOptions.legend.data.push(legendItem)
                      seriesItem.name = v.key
                      // 设置折线数据
                      seriesItem.data.push(v.value)
                      // 设置折线颜色
                      seriesItem.itemStyle.color = lineColor[index]
                      // 设置折线区域颜色
                      seriesItem.areaStyle.color = lineColor[index]
                      // 设置折线颜色
                      seriesItem.lineStyle.color = lineColor[index]
                      chartOptions.series.push(seriesItem)
                    }
                  })
                })
              } else {
                // 阿里返回图表数据
                chartOptions.xAxis.data = v.data.map(d => {
                  const formatTime = d.datetime ? dayjs(d.datetime).format('HH:mm') : '00:00'
                  return formatTime
                })
                chartOptions.series[0].data = v.data.map(d => d.value)
              }
              return chartOptions
            })
            const cardList = (res.data?.stateCards || []).map(c => {
              return { ...c, key: this.$uuid() }
            })
            this.detailList.push({ key: 'faultInfo', data: chartList, cardList, refreshKey: this.$uuid() })
            // 过30秒开始定时刷新指标
            if (this.tiemOutNum) clearTimeout(this.this.tiemOutNum)
            this.tiemOutNum = setTimeout(() => {
              this.updateCardList()
              clearTimeout(this.tiemOutNum)
            }, 30000)
          }
          // this.detailList.push({ key: 'faultInfo', data: [], cardList: [
          //     {
          //         key: this.$uuid(),
          //         status: 0,
          //         statusStr: '异常',
          //         total: 4,
          //         errorCount: 0,
          //         normalCount: 4,
          //     },
          //     {
          //         key: this.$uuid(),
          //         status: 1,
          //         statusStr: '正常',
          //         total: 4,
          //         errorCount: 0,
          //         normalCount: 4,
          //     },
          //     {
          //         key: this.$uuid(),
          //         status: 2,
          //         statusStr: '未检查',
          //         total: 4,
          //         errorCount: 0,
          //         normalCount: 4,
          //     },
          // ] })
          this.setUsedTime(this.detailList[0]?.data)
        }
      })
    },
    handleClose() {
      this.$emit('input', false)
      this.$emit('on-close', false)
    },
    setUsedTime(listItem) {
      // status 0-已生成 1-已启动 2-实训中 3-已结束 4-已终止
      if (listItem.status == 0 || listItem.status == 1) {
        this.currentTotalTime = `00:00:00`
        return
      }
      if (listItem.status == 2) {
        const totalTime = listItem.totalTime * 60
        let currentTime = listItem.currentTime ? dayjs(listItem.currentTime) : dayjs()
        this.setIntervalNum = setInterval(() => {
          const startTime = dayjs(listItem.trainingStartTime)
          const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
          const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
          const durationSecond = currentTime.diff(startTime, 'second') // 距离时间秒
          let totalHour = durationHour == 0 ? 0 : durationHour
          let totalMin = durationMinutes - durationHour * 60
          let totalSecond = durationSecond - durationMinutes * 60
          totalHour = totalHour < 10 ? `0${totalHour}` : totalHour
          totalMin = totalMin < 10 ? `0${totalMin}` : totalMin
          totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
          this.currentTotalTime = `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
          if (durationSecond >= totalTime) {
            clearInterval(this.setIntervalNum)
            this.currentTotalTime = this.showtime(totalTime)
          } else {
            currentTime = currentTime.add(1, 's')
          }
        }, 1000)
        return
      }
      if (listItem.status == 3 || listItem.status == 4) {
        const startTimeStamp = dayjs(listItem.trainingStartTime).valueOf()
        const endTimeStamp = dayjs(listItem.studentEndTime).valueOf()
        if (endTimeStamp < startTimeStamp) return '00:00:00'
        const startTime = dayjs(listItem.trainingStartTime)
        const currentTime = dayjs(listItem.studentEndTime)
        const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
        const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
        const durationSecond = currentTime.diff(startTime, 'second') // 距离时间秒
        let totalHour = durationHour && durationHour == 0 ? 0 : durationHour
        let totalMin = durationMinutes - durationHour * 60
        let totalSecond = durationSecond - durationMinutes * 60
        totalHour = totalHour < 10 ? `0${totalHour}` : totalHour
        totalMin = totalMin < 10 ? `0${totalMin}` : totalMin
        totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
        this.currentTotalTime = `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
        return
      }
    },
    showtime(totalTime) {
      const hour = Math.floor(totalTime / (60 * 60)) // 计算小时
      const minute = Math.floor((totalTime % (60 * 60)) / 60) // 计算分钟
      const seconds = totalTime - (hour * 60 * 60) - (minute * 60) // 计算秒数
      const value =
        this.formTime(hour) +
        ':' +
        this.formTime(minute) +
        ':' +
        this.formTime(seconds)
      return value
    },
    formTime(time) {
      if (time < 10) {
        return `0${time}`
      }
      return `${time}`
    },
    updateCardList() {
      const { data } = this
      const params = {
        trainingId: data.trainingId || '',
        topicId: data.topicId || '',
        userId: data.userId || ''
      }
      if (this.intervalTimeCount) clearInterval(this.intervalTimeCount)
      // 接口请求指标数据
      this.intervalTimeCount = setInterval(() => {
        queryIndexApi(params).then(res => {
          if (res.code === 200) {
            this.detailList.forEach(t => {
              if (t.key === 'sceneInfo') {
                t.data = res.data?.sceneList
                t.refreshKey = this.$uuid()
              }
              if (t.key === 'faultInfo') {
                t.cardList = (res.data?.stateCards || []).map(c => {
                  return { ...c, key: this.$uuid() }
                })
                t.data = res.data?.lineCharts.map(v => {
                  const chartOptions = _.cloneDeep(this.chartOptions)
                  chartOptions.key = this.$uuid()
                  chartOptions.title.text = v.title
                  //   platform 1-阿里 2-华为
                  if (res.data?.platform == 2) {
                    // 华为返回图图表数据
                    chartOptions.xAxis.data = []
                    chartOptions.series = []
                    chartOptions.legend.data = []
                    v.data.forEach(d => {
                      const formatTime = d.datetime ? dayjs(d.datetime).format('HH:mm') : '00:00'
                      chartOptions.xAxis.data.push(formatTime)
                      d.charts?.forEach((v, index) => {
                        if (chartOptions.series[index]) {
                          chartOptions.series[index].data.push(v.value)
                        } else {
                          const seriesItem = _.cloneDeep(this.chartOptions.series[0]) // 指标数据设置
                          // 设置图例
                          const legendItem = {
                            name: v.key,
                            icon: 'circle',
                            textStyle: {
                              color: lineColor[index],
                              fontSize: '10px'
                            },
                            itemHeight: 1
                          }
                          chartOptions.legend.data.push(legendItem)
                          seriesItem.name = v.key
                          // 设置折线数据
                          seriesItem.data.push(v.value)
                          // 设置折线颜色
                          seriesItem.itemStyle.color = lineColor[index]
                          // 设置折线区域颜色
                          seriesItem.areaStyle.color = lineColor[index]
                          // 设置折线颜色
                          seriesItem.lineStyle.color = lineColor[index]
                          chartOptions.series.push(seriesItem)
                        }
                      })
                    })
                  } else {
                    // 阿里返回图表数据
                    chartOptions.xAxis.data = v.data.map(d => {
                      const formatTime = d.datetime ? dayjs(d.datetime).format('HH:mm') : '00:00'
                      return formatTime
                    })
                    chartOptions.series[0].data = v.data.map(d => d.value)
                  }
                  return chartOptions
                })
                t.refreshKey = this.$uuid()
              }
            })
          }
        })
      }, 30000)
    },
    handlePlayerError(data) {
      this.isPlayerError = true
    },
    // 重新加载
    handleReload() {
      this.isPlayerError = false
      this.$refs?.MediaPlayerRef?.reloadVideo(this.detailInfo.desktopUrl || '')
    },
    // 刷新页面
    handleRefresh() {
      this.initData()
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .court-detail {
    display: flex;
    flex-direction: column;
    background-color: #0f837a;
    color: #ffffff;
    background: transparent;
    .el-dialog__header {
        border-bottom: none;
    }
    .el-dialog__body {
        height: calc(100% - 54px);
        background-color: #12171e;
        padding: 0 16px;
        background: transparent;
    }
    .el-dialog__wrapper {
        top: -1px;
        // background-image: url('~@/assets/image/lg-screen-bg.jpg');
    }
}
::v-deep .body-img {
  background-image: url('~@/assets/image/lg-screen-bg.jpg');
}
.el-dialog__wrapper {
    top: -1px;
    // background-image: url('~@/assets/image/lg-screen-bg.jpg');
}
.custom-title {
    text-align: center;
    font-size: 21px;
    font-weight: 600;
    flex: 1;
}
.main {
    width: 100%;
    height: 100%;
    display: flex;
    padding: 4px 0;
    .main-left {
        flex: 1;
        display: flex;
        flex-direction: column;
        .main-left-header {
            height: 44px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            .btn-item {
              margin-right: 12px;
              padding: 2px 24px;
              height: 28px;
              &.actived {
                background-color: #09B28E;
                border-color: #09B28E;
                color: #FFFFFF;
              }
            }
        }
        .main-left-content {
            position: relative;
            height: calc(100% - 50px);
            // flex: 1;
            // border: 1px solid #09B28E;
            .content-iframe {
                width: 100%;
                height: 100%;
            }
            .content-empty {
                width: 100%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .player-error {
              position: absolute;
              height: 36px;
              width: 200px;
              top: calc(50% - 18px);
              left: calc(50% - 100px);
              font-size: 14px;
              color: #ffffff;
              display: flex;
              justify-content: center;
              align-items: center;
              cursor: pointer;
              z-index: 999;
            }
        }
    }
    .main-right {
        width: 350px;
        height: 100%;
        display: flex;
        flex-direction: column;
        margin-left: 12px;
        .info-title {
            height: 35px;
            background-color: #0f837a;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .item-info {
            height: calc((100% - 16 * 2px) / 3);
            border: 1px solid #09b28e;
            margin-block-end: 16px;
            color: #ffffff;
            &.item-info-1 {
                 height: 100%;
            }
            &.item-info-2 {
                height: calc((100% - 16 * 1px) / 2);
            }
            &.item-info-3 {
                 height: calc((100% - 16 * 2px) / 3);
            }
            &.basic-info-1 {
                margin-bottom: 0;
            }
            &.basic-info-2 {
                margin-bottom: 16px;
            }
            &.basic-info-3 {
                margin-bottom: 16px;
            }
            &.scene-info-1 {
                margin-bottom: 0;
            }
            &.scene-info-2 {
                margin-bottom: 0;
            }
            &.scene-info-3 {
                margin-bottom: 16px;
            }
            &.fault-info-1 {
                margin-bottom: 0;
            }
            &.fault-info-2 {
                margin-bottom: 0;
            }
            &.fault-info-3 {
                margin-bottom: 0;
            }
        }
        .info-content {
            height: calc(100% - 35px);
            overflow: auto;
            padding: 8px 16px;
            .list-item-row {
                min-height: 35px;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                .label {
                    white-space: nowrap;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 8px;
                }
                .value {
                    white-space: nowrap;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            }
            .list-item-col {
            }
            .scene-list {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background-color: #09b28e;
                height: 35px;
                margin-bottom: 8px;
                padding: 0 8px;
                &.scene-list-0 {
                    background-color: #999999;
                }
                &.scene-list-1 {
                    background-color: #1e9fbd;
                }
                &.scene-list-2 {
                    background-color: #09b28e;
                }
                .scnen-name {
                    flex: 1;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                }
            }
            .info-content-chart {
                width: 100%;
                height: 100%;
            }
            .index-card {
                width: 100%;
                height: 80px;
                display: flex;
                align-items: center;
                background-color: #09b28e;
                padding: 8px 16px;
                border-radius: 8px;
                margin-bottom: 8px;
                &.card-status-0 {
                    background-color: #ff1a0042;
                }
                &.card-status-1 {
                    background-color: #00fff429;
                }
                &.card-status-2 {
                    background-color: #ff801b4d;
                }
                .index-card-left {
                    height: 62px;
                    width: 62px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 50%;
                    background-color: #0f837a;
                    &.card-status-0 {
                        background-color: #FF1A00;
                    }
                    &.card-status-1 {
                        background-color: #09B28E;
                    }
                    &.card-status-2 {
                        background-color: #FF801B;
                    }
                }
                .index-card-right {
                    flex: 1;
                    margin-left: 16px;
                    .index-item {
                        height: 20px;
                        line-height: 20px;
                        &.card-status-0 {
                            color: #FF1A00;
                        }
                        &.card-status-1 {
                            color: #09B28E;
                        }
                        &.card-status-2 {
                            color: #FF801B;
                        }
                    }
                }
            }
        }
    }
}
.dialog-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title-button {
        // color: #09b28e;
        color: #ffffff;
        font-size: 18px;
        cursor: pointer;
    }
}
</style>
