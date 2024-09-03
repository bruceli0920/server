<template>
    <div class="practical-training-review">
        <div class="review-title">{{ trainingName }}</div>
        <div class="review-header">
             <div class="review-header-left">
                <img src="@/assets/image/initial.svg" class="company-logo" />
                <div class="company-title">国网云实训观测台</div>
             </div>
             <div class="review-header-right">
                <div class="topic-select">
                     <el-select
                        v-model="topicId"
                        placeholder="请选择"
                        @change="handleChangeTopic"
                        :multiple="true"
                        :clearable="true"
                        collapse-tags
                        :popper-append-to-body="false"
                        popper-class="topic-select-list"
                    >
                        <el-option
                            v-for="item in topicList"
                            :key="item.id"
                            :label="item.name"
                            :value="item.id"
                        >
                        </el-option>
                    </el-select>
                </div>
                <div class="system-time">
                    <div class="date">{{ currentDate }}</div>
                    <div class="time">{{ currentTime }}</div>
                </div>
             </div>
        </div>
        <div class="split-line"></div>
        <div class="review-main">
            <div class="review-main-left">
                <i class="el-icon-d-arrow-left btn-icon" @click="handleClickLeft"></i>
            </div>
            <div class="review-main-content">
                <div class="content-list">
                    <div 
                        v-for="listItem, itemIndex in tableData" 
                        :key="listItem.id" 
                        class="list-item" 
                        :class="[(itemIndex + 1)%4 !== 0 ? 'has-margin' : '', `border-color-${listItem.status}` ]"
                    >
                        <el-row class="list-item-row">
                            <el-col class="list-item-col">{{ listItem.unitName }}/{{ listItem.userName }}</el-col>
                            <el-col class="list-item-col status-content">
                                <!-- <div class="status-icon" :class="{'success': listItem.status == 2 || listItem.status == 3 || listItem.status == 4}"  @click="handleClickIcon(listItem)">
                                    <div class="icon-content" :class="{'success': listItem.status == 3 || listItem.status == 4}"></div>
                                </div> -->
                                <div class="status-icon" :class="[`background-color-${listItem.status}`]"  @click="handleClickIcon(listItem)"></div>
                            </el-col>
                        </el-row>
                        <el-row class="list-item-row">
                            <div class="list-item-col width-1">课题名称：{{ listItem.topicName }}</div>
                        </el-row>
                        <el-row class="list-item-row">
                            <div class="list-item-col" :class="[`color-${listItem.status}`]">
                                <div class="label">耗时</div>
                                <div class="value">{{ setUsedTime(listItem) }}</div>
                            </div>
                            <div class="list-item-col">
                                <div class="label">预计耗时</div>
                                <div class="value">{{ listItem.totalTime || '--'}}分钟</div>
                            </div>
                            <div class="list-item-col" :class="[`color-${listItem.status}`]">
                                <div class="label">状态</div>
                                <div class="value">{{ listItem.statusName || '--'}}</div>
                            </div>
                        </el-row>
                        <el-row class="list-item-row">
                            <el-progress 
                                type="line"
                                :percentage="Number(listItem.schedule || 0)"
                                :stroke-width="35"
                                :text-inside="true"
                                color="#09B28E"
                                define-back-color="#8f7d7d"
                                text-color="#ffffff"
                                stroke-linecap="square"
                                style="width:100%;"
                                :format="(percentage) => `实训进度：${percentage}%`"
                            />
                        </el-row>
                    </div>
                </div>
                <div class="content-footer">
                    <div class="page-list">
                        <div class="item-spacing"></div>
                        <div 
                            v-for="item in pageInfo.maxPage" 
                            :key="item" class="page-list-item item-spacing" 
                            :class="[{'is-actived': item === pageInfo.currentPage}]"
                            @click="handleClickPage(item)"
                        >
                        {{ item }}
                        </div>
                        <div class="item-spacing"></div>
                    </div>
                </div>
            </div>
            <div class="review-main-right">
                <i class="el-icon-d-arrow-right btn-icon"  @click="handleClickRight"></i>
            </div>
        </div>
        <div class="split-line"></div>
        <div class="review-footer">
            <template v-for="(item,index) in footerInfoFields" >
                <span :key="index" v-if="item.prop === 'desc'">
                    <span v-for="i, ind in footerInfo[item.prop]" :key="ind" :class="[`color-${i.type}`]">
                        <span>{{ i.label || '' }}</span>
                        <span>{{ i.value }}</span>
                        <span v-if="ind !== item.values.length - 1">，</span>
                    </span>
                </span>
                <span :key="index" v-else>
                    <span class="label">{{ item.label }}:</span>
                    <span class="value">{{ footerInfo[item.prop] }}</span>
                </span>
            </template>
        </div>

        <view-court-detail
            v-if="viewCourtDetailVisible"
            :data="selectData"
            v-model="viewCourtDetailVisible"
            @on-close="handleCloseView"
        />
    </div>
</template>

<script>
import ViewCourtDetail from '@/views/components/view-court-detail'
import { getCourtList, getCourtTopics } from '@/api/task'
import { scaleScreen, resetScaleScreen } from '@/api/scale'
import dayjs from 'dayjs'
 const weekList = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
export default {
    name: 'PracticalTrainingReview',
    components: {
        ViewCourtDetail
    },
    data() {
        return {
            currentDate: '--',
            currentTime: '--',
            currentDateTimeNum: null,
            mainLoading: false,
            trainingName: '',
            topicId: [],
            topicList: [
                { id: '1', name: '课题1' },
                { id: '2', name: '课题2' },
                { id: '3', name: '课题3' },
            ],
            footerInfoFields: [
                { prop: 'unitName', label: '活动单位', value: '' },
                // { prop: 'unitName', label: '承办单位', value: '国网通信公司' },
                { prop: 'taskTime', label: '活动时间', value: '2024-05-31 - 2024-09-21' },
                { prop: 'desc', label: '实训人数', values: [
                    {label: '实训人数：', value: '20人', type: '1'},
                    {label: '', value: '进行中10人', type: '2'},
                    {label: '', value: '完成5人', type: '3'},
                    {label: '', value: '未参与5人', type: '4'},
                ] },
            ],
            footerInfo: {
                unitName: '',
                taskTime: '',
                desc: []
            },
            pageInfo: {
                currentPage: 1,
                pageSize: 12,
                maxPage: 0
            },
            tableData: [],
            total: 0,
            viewCourtDetailVisible: false,
            selectData: {
                src: 'http://localhost:9528/backend/index'
            },
            setIntervalNum: null
        }
    },
    mounted() {
        this.setScaleScreen()
        window.addEventListener('resize', this.setScaleScreen)
        this.initData()
    },
    watch: {
        'pageInfo.currentPage': {
            handler(currentPage) {
                this.getTableList()
            },
            deep: true
        }
    },
    methods: {
        setScaleScreen() {
            scaleScreen()
        },
        initData() {
            // 设置当前时间
            this.currentDateTimeNum = setInterval(() => {
                const currentDate = dayjs().format('MM月DD日')
                const week =  weekList[Number(dayjs().day())]
                this.currentDate = `${currentDate} ${week}`
                this.currentTime = dayjs().format('HH:mm:ss')
            }, 1000)
            const trainingId = this.$route?.query?.trainingId || '19'
            getCourtTopics({ trainingId }).then(res => {
                this.topicList = res.data || []
                // this.topicId = [res.data[0].id] // 默认查询的课题
                this.getTableList()
            })

        },
        getTableList() {
            // 清除定时任务
            if (this.setIntervalNum) clearInterval(this.setIntervalNum)
            this.mainLoading = true
            const pageSize = this.pageInfo.pageSize
            const pageNum = this.pageInfo.currentPage
            const params = {
                trainingId: this.$route?.query?.trainingId || '19',
                topicId: this.topicId.join(','),
                pageSize,
                pageNum
            }
            getCourtList(params).then(res => {
                if(res.code == 200) {
                    this.tableData = (res.data?.practiceDtos?.list || []).map(v => {
                        return {...v}
                    })
                    this.total = res.data?.activeUserNum || 0
                    // 活动名称
                    this.trainingName = res.data?.trainingName || '--'
                    // 分页数量
                    this.pageInfo.maxPage = Math.ceil((res.data?.activeUserNum || 0) / pageSize)
                    // 组织单位
                    this.footerInfo.unitName = res.data?.unitName || '--'
                    // 活动时间
                    this.footerInfo.taskTime = `${res.data?.beginTime || '--'} - ${res.data?.endTime || '--'}`
                    // 活动人员信息
                    // this.footerInfo.desc = `${res.data?.activeUserNum || '0'}人，完成${res.data?.completeUserNum || '0'}人，进行中${res.data?.inUserNum || 0}人，未参与${res.data?.unActiveUserNum || 0}人`
                    this.footerInfo.desc = [
                        {label: '实训人数：', value: `${res.data?.activeUserNum || '0'}人`, type: '9'},
                        {label: '', value: `进行中${res.data?.inUserNum || 0}`, type: '2'},
                        {label: '', value: `完成${res.data?.completeUserNum || '0'}人`, type: '3'},
                        {label: '', value: `未参与${res.data?.unActiveUserNum || 0}人`, type: '1'},
                    ]
                }
            }).finally(()=>{
                this.mainLoading = false
                // 清除定时任务
                if (this.setIntervalNum) clearInterval(this.setIntervalNum)
                // 开启定时任务
                this.setIntervalNum = setInterval(this.setNextPage, 1000 * 60 * 1)
            })
        },
        setNextPage() {
            const { pageInfo } = this
            if (pageInfo.maxPage === 0 || pageInfo.maxPage === 1 ) {
                return this.getTableList()
            }
            if (pageInfo.currentPage === pageInfo.maxPage) return this.pageInfo.currentPage = 1
            this.pageInfo.currentPage++
        },
        handleChangeTopic(val) {
            this.pageInfo.currentPage = 1
            this.getTableList()
        },
        handleClickLeft() {
            if (this.pageInfo.currentPage === 1) return
            this.pageInfo.currentPage--
        },
        handleClickRight() {
            if (this.pageInfo.currentPage === this.pageInfo.maxPage) return
            this.pageInfo.currentPage++
        },
        handleClickPage(item) {
            this.pageInfo.currentPage = Number(item)
        },
        handleClickIcon(item) {
            // 关闭定时任务
            if (this.setIntervalNum) clearInterval(this.setIntervalNum)
            this.selectData = item
            this.selectData.trainingName = this.trainingName
            this.viewCourtDetailVisible = true
        },
        handleCloseView() {
            // 关闭定时任务
            if (this.setIntervalNum) clearInterval(this.setIntervalNum)
            this.setIntervalNum = setInterval(this.setNextPage, 1000 * 60 * 1)
        },
        setUsedTime(listItem) {
            // status 0-已生成 1-已启动 2-实训中 3-已结束 4-已终止
            if (listItem.status == 0 || listItem.status == 1) {
                return `00:00:00`
            }
            if (listItem.status == 2) {
                const startTime =  dayjs(listItem.studentStartTime)
                const currentTime =  dayjs()
                const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
                const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
                const durationSecond = currentTime.diff(startTime, "second") // 距离时间秒
                const totalHour = durationHour == 0 ? '00' : durationHour
                const totalMin = durationMinutes - durationHour * 60
                let totalSecond = durationSecond - durationMinutes * 60
                totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
                return `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
            }
            if (listItem.status == 3 || listItem.status == 4) {
                const startTime =  dayjs(listItem.studentStartTime)
                const currentTime =  dayjs(listItem.studentEndTime)
                const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
                const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
                const durationSecond = currentTime.diff(startTime, "second") // 距离时间秒
                const totalHour = durationHour == 0 ? '00' : durationHour
                const totalMin = durationMinutes - durationHour * 60
                let totalSecond = durationSecond - durationMinutes * 60
                totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
                return `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
                // return listItem.usedTime || '0'
            }
        },
        // 重置屏幕放缩比例
        resetScaleScreen() {
            window.removeEventListener('resize', this.setScaleScreen)
            resetScaleScreen()
        }
    },
    beforeDestroy() {
        this.resetScaleScreen()
        // 清除定时任务
        if (this.setIntervalNum) clearInterval(this.setIntervalNum)
        if (this.currentDateTimeNum) clearInterval(this.currentDateTimeNum)
    }
}
</script>

<style lang="scss" scoped>
$background-color: #0f837a;
// $background-main-color: #12171e;
// $background-main-color: #0f837a;
$background-main-color: #0f837a;
// $background-color: #12171e;
.practical-training-review {
    height: 100%;
    // background-color: $background-color;
    color: #ffffff;
    // color: #09B28E;
    .review-title {
        font-size: 24px;
        font-weight: 600;
        height: 50px;
        text-align: center;
        background-color: $background-color;
        display: flex;
        justify-content: center;
        align-items: flex-end;
    }
    .review-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 20px 16px 20px;
        background-color: $background-color;
        .review-header-left {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            .company-logo {
                height: 56px;
                margin-right: 16px;
            }
            .company-title {
                height: 28px;
                line-height: 28px;
                align-self: flex-end;
            }
        }
        .review-header-right {
            display: flex;
            align-items: flex-end;
            .topic-select {
                margin-right: 16px;
                ::v-deep .el-input__inner {
                    background-color: $background-color;
                    color: #ffffff;
                    border-color: #09B28E;
                }
                ::v-deep .el-select .el-tag {
                    max-width: 70%;
                }
                ::v-deep .el-select__tags {
                    flex-wrap: nowrap;
                }
            }
            .topic-select-list {

            }
            .system-time {
                width: 140px;
                text-align: right;
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                .date {
                    font-size: 14px;
                    margin-bottom: 8px;
                }
                .time {
                    font-size: 26px;
                    display: inline-block;
                    line-height: 26px;
                    vertical-align: bottom;
                }
            }
        }
        
    }
    .review-main {
        height: calc(100% - 176px);
        width: 100%;
        padding: 0 20px;
        background-color: $background-main-color;
        display: flex;
        .review-main-left {
            height: 100%;
            width: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .review-main-right {
            height: 100%;
            width: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .btn-icon {
            font-size: 32px;
            color: #09B28E;
            cursor: pointer;
            &:hover {
                transform: scale(1.2);
            }
        }
        .review-main-content {
            height: 100%;
            flex: 1;
            .content-list {
                height: calc(100% - 44px);
                overflow: auto;
                // display: flex;
                // flex-wrap: wrap;
                .list-item {
                    // border: 1px solid #ffffff;
                    border: 1px solid #09B28E;
                    height: 200px;
                    width: calc((100% - 3 * 16px) / 4);
                    height: calc((100% - 3 * 16px) / 3);
                    margin-top: 16px;
                    padding: 8px;
                    overflow: auto;
                    display: inline-flex;
                    flex-direction: column;
                    justify-content: space-between;
                    &.has-margin {
                        margin-right: 16px;
                    }
                    &.border-color-1 {
                        color: #999999;
                        border-color: #999999;
                    }
                    &.border-color-2 {
                        color: #409eff;
                        border-color: #409eff;
                    }
                    &.border-color-3 {
                        color: #67a23c;
                        border-color: #67a23c;
                    }
                    &.border-color-4 {
                        color: #67a23c;
                        border-color: #67a23c;
                    }
                    &.border-color-9 {
                        color: #ffffff;
                        border-color: #ffffff;
                    }
                    .list-item-row {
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
                        width: 50%;
                        white-space: nowrap;
                        // overflow: hidden;
                        // text-overflow: ellipsis;
                    }
                    .width-1 {
                        width: 100%;
                    }
                    .status-content {
                        display: flex;
                        justify-content: flex-end;
                        align-items: center;
                        .status-icon {
                            width: 26px;
                            height: 26px;
                            border-radius: 50%;
                            background-color: #999999;
                            padding: 4px;
                            cursor: pointer;
                            &.success {
                                background-color: #09B28E;
                            }
                            &.background-color-1 {
                                background-color: #999999;
                            }
                            &.background-color-2 {
                                background-color: #409eff;
                            }
                            &.background-color-3 {
                                background-color: #67a23c;
                            }
                            &.background-color-4 {
                                background-color: #67a23c;
                            }
                            &.background-color-9 {
                                background-color: #ffffff;
                            }
                            .icon-content {
                                width: 100%;
                                height: 100%;
                                border-radius: 50%;
                                background-color: #999999;
                                &.success {
                                    background-color: #09B28E;
                                }
                            }
                        }
                    }
                }
            }
            .content-footer {
                height: 44px;
                .page-list {
                    display: flex;
                    height: 100%;
                    align-items: center;
                    justify-content: center;
                    .page-list-item {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        width: 28px;
                        height: 28px;
                        border-radius: 50%;
                        color: #09B28E;
                        border: 1px solid #09B28E;
                        font-size: 12px;
                        cursor: pointer;
                        &:hover {
                            border: 1px solid #ffffff;
                            color: #ffffff;
                            transform: calc(1.1);
                        }
                        &.is-actived {
                            border: 1px solid #ffffff;
                            color: #ffffff;
                        }
                    }
                    .item-spacing {
                        margin-right: 8px;
                    }
                }
            }
        }
    }
    .review-footer {
        padding: 0 20px;
        height: 50px;
        text-align: center;
        background-color: $background-color;
        padding-top: 24px;
        padding-bottom: 12px;
        .label {
            margin-right: 8px;
        }
        .value {
            margin-right: 24px;
        }
    }
    .split-line {
        height: 1px;
        width: 100%;
        background-color: #ffffff;
    }
    .color-1 {
        color: #999999;
    }
    .color-2 {
        color: #409eff;
    }
    .color-3 {
        color: #67a23c;
    }
     .color-4 {
        color: #67a23c;
    }
    .color-9 {
        color: #ffffff;
    }
}
</style>