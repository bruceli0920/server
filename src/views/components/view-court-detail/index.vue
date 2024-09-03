<template>
    <el-dialog append-to-body title="观赛台详情" :fullscreen="true" :visible.sync="dialogVisible" @close="handleClose" custom-class="court-detail" center :show-close="false">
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
                    <div>视屏操作按钮</div>
                </div>
                <div class="main-left-content">
                    <iframe
                        v-if="detailInfo.url"
                        class="content-iframe" 
                        :src="detailInfo.url"
                        allowfullscreen
                        webkitallowfullscreen
                        mozallowfullscreen
                    ></iframe>
                    <div v-else class="content-empty">
                        暂无视频
                    </div>
                </div>
            </div>
            <div class="main-right">
                <!-- 基本信息 -->
                <template v-for="item,index in detailList">
                    <div v-if="item.key === 'baseInfo'" :key="index" class="item-info" :class="[`item-info-${rightInfoLength}`, `basic-info-${rightInfoLength}`]">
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
                                    <div class="value">{{ item.data.totalTime || '--'}}分钟</div>
                                </el-col>
                                <!-- <el-col :span="8" class="list-item-col">
                                    <div class="label">得分</div>
                                    <div class="value">{{ item.data.studentScore || '--'}}分钟</div>
                                </el-col> -->
                                <el-col :span="8" class="list-item-col">
                                    <div class="label">状态</div>
                                    <div class="value">{{ item.data.statusName || '--'}}</div>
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
                                    :format="(percentage) => `实训进度：${percentage}%`"
                                />
                            </el-row>
                        </div>
                    </div>
                    <!-- 场景信息 -->
                    <div v-else-if="item.key === 'sceneInfo'" :key="index" class="item-info" :class="[`item-info-${rightInfoLength}`, `scene-info-${rightInfoLength}`]">
                        <div class="info-title">运营场景</div>
                        <div class="info-content">
                            <!-- sceneStatusCode 0-未开始 1-进行中 2-已完成 -->
                            <div v-for="scene,sceneIndex in item.data" :key="scene.sceneId" class="scene-list" :class="[`scene-list-${scene.sceneStatusCode}`]">
                                <div class="scnen-name">{{`场景${sceneIndex + 1}：${scene.sceneName}`}}</div>
                                <div>{{ scene.sceneStatus }}</div>
                            </div>
                        </div>
                    </div>
                    <!-- 故障信息 -->
                    <div v-else-if="item.key === 'faultInfo'" :key="index" class="item-info" :class="[`item-info-${rightInfoLength}`, `fault-info-${rightInfoLength}`]">
                        <div class="info-title">故障场景</div>
                        <div class="info-content">
                           <template v-for="card in item.cardList">
                                <div
                                    :key="card.key"
                                    :id="card.key"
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
                                            总数：{{ card.total || 0}}
                                        </div>
                                    </div>
                                </div>
                            </template>
                            <template v-for="chart in item.data">
                                <line-chart
                                    :key="chart.key"
                                    :id="chart.key"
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
import { queryUserCourtDetail } from '@/api/task'
import LineChart from '@/components/line-chart'
import dayjs from 'dayjs'
import _ from "lodash";
export default {
    name: 'ViewCourtDetail',
    components: { LineChart },
    props: {
        value: {
            type: Boolean,
            default: false
        },
        data: {
            type: Object,
            default: () => {}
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
                xAxis: {
                    type: 'category',
                    boundaryGap: true,
                    gridIndex: 0,
                    axisLabel: {
                        rotate: 60,
                    },
                    axisLine: {
                        show: false,
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            opacity: 0.45,
                        }
                    },
                    axisTick: {
                        show: false,
                    },
                    data: []
                },
                yAxis: {
                    type: 'value',
                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            opacity: 0.45,
                        }
                    },
                    min: 0,
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    }
                },
                series: [
                    {   
                        data: [],
                        type: 'line',
                        showSymbol: false,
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
            currentTotalTime: '00:00:00'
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
    computed: {
        rightInfoLength() {
            return this.detailList.length
        }
    },
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            const { data } = this
            const params = {
                trainingId: data.trainingId || '',
                topicId: data.topicId || '',
                userId: data.userId || ''
            }
            queryUserCourtDetail(params).then(res => {
                if (res.code == 200) {
                    this.detailInfo = res.data
                    // 设置基本信息
                    this.detailList.push({ key: 'baseInfo', data: res.data})
                    // 设置场景信息
                    if(res.data?.sceneList && res.data?.sceneList.length) {
                        this.detailList.push({ key: 'sceneInfo', data: res.data?.sceneList})
                    }
                    // 设置折线图 
                    if(res.data?.lineCharts && res.data?.lineCharts?.length) {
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
                            chartOptions.xAxis.data = v.data.map(d => {
                                const formatTime = d.datetime ? dayjs(d.datetime).format('HH:mm') : '00:00'
                                return formatTime
                            });
                            chartOptions.series[0].data = v.data.map(d => d.value)
                            chartOptions.key = this.$uuid()
                            chartOptions.title.text = v.title
                            return chartOptions
                        })
                        const cardList = (res.data?.stateCards || []).map(c => {
                            return { ...c, key: this.$uuid() }
                        })
                        this.detailList.push({ key: 'faultInfo', data: chartList, cardList })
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
                return this.currentTotalTime = `00:00:00`
            }
            if (listItem.status == 2) {
                return this.setIntervalNum = setInterval(() => {
                    const startTime =  dayjs(listItem.studentStartTime)
                    const currentTime =  dayjs()
                    const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
                    const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
                    const durationSecond = currentTime.diff(startTime, "second") // 距离时间秒
                    const totalHour = durationHour == 0 ? '00' : durationHour
                    const totalMin = durationMinutes - durationHour * 60
                    let totalSecond = durationSecond - durationMinutes * 60
                    totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
                    this.currentTotalTime = `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
                }, 1000)
            }
            if (listItem.status == 3 || listItem.status == 4) {
                const startTime =  dayjs(listItem.studentStartTime)
                const currentTime =  dayjs(listItem.studentEndTime)
                const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
                const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
                const durationSecond = currentTime.diff(startTime, "second") // 距离时间秒
                const totalHour = durationHour && durationHour == 0 ? '00' : durationHour
                const totalMin = durationMinutes - durationHour * 60
                let totalSecond = durationSecond - durationMinutes * 60
                totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
                // return this.currentTotalTime = listItem.usedTime || '0'
                return this.currentTotalTime = `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
            }
        },
    },
    beforeDestroy() {
        if (this.setIntervalNum) {
            clearInterval(this.setIntervalNum)
        }
    }
}
</script>

<style lang="scss" scoped>
::v-deep .court-detail {
    background-color: #0f837a;
    color: #ffffff;
    .el-dialog__header {
        border-bottom: none;
    }
    .el-dialog__body {
        height: calc(100% - 54px);
        background-color: #12171e;
        padding: 0 16px;
    }
    .el-dialog__wrapper {
        top: -1px;
    }
}
.el-dialog__wrapper {
    top: -1px;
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
        }
        .main-left-content {
            flex: 1;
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
        color: #09b28e;
        font-size: 18px;
        cursor: pointer;
    }
}
</style>