<!-- 检修进度页面 -->
<template>
    <div class="fault-questions">
        <div class="info-title">检修验证问题清单</div>
        <!-- <basic-info :data="baseInfo" :fields="basicFields" :showClose="false"></basic-info> -->
        <div class="drill-info">
            <div class="info-title">添加检修验证进度</div>
            <div class="info-content">
                <ex-form
                    ref="drillForm"
                    :fields="formFields"
                    :model="formData"
                    label-suffix="："
                    label-width="100px"
                    :rules="rules"
                >
                </ex-form>
                <div class="info-footer">
                    <el-button type="primary" @click="handleClick">确认</el-button>
                </div>
            </div>
            <div class="info-title bottom-line">处理时间线</div>
            <div class="info-time-line">
                <!-- <el-steps direction="vertical" :active="activeIndex">
                    <el-step v-for="item in timelineList" :key="item.scheduleId" :title="item.progressName">
                        <template #description>
                            <div class="timeline-content">
                                <div class="timeline-desc">
                                    <div class="timeline-desc-item">{{ item.tiem || '--'}}</div>
                                    <div class="timeline-desc-item">{{ item.nodeName || '--' }}</div>
                                    <div class="timeline-desc-item">{{ item.content || '--' }}</div>
                                </div>
                                <div class="timeline-desc timeline-desc-right">
                                    <div v-if="item.progressName == '注入攻击'" class="step-log">
                                        <p v-for="log, logIndex in item.consoleLog" :key="logIndex">
                                            {{ log }}
                                        </p>
                                    </div>
                                    <div class="timeline-btn">
                                        <el-button v-if="item.progressName == '注入攻击'" size="small" type="primary" @click="handleCheck(item)">检 查</el-button>
                                        <el-button v-if="item.progressName == '注入攻击'" size="small" type="primary" @click="handleFallBack(item)">回 退</el-button>
                                        <el-button v-if="item.progressName == '诊断定位'" size="small" type="primary" @click="handleFillResult(item)">填写结果</el-button>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </el-step>
                </el-steps> -->
                <el-timeline>
                    <el-timeline-item 
                        v-for="item in timelineList" 
                        :key="item.id"
                        :icon="item.icon"
                    >
                        <div class="timeline-title">{{ item.nodeName || '节点名称' }}</div>
                        <div class="timeline-content">
                            <div class="timeline-desc">
                                <div class="timeline-desc-item">进度时间：{{ item.time || '13:05:31'}}</div>
                                <div class="timeline-desc-item">{{ item.content || '内容..'}}</div>
                            </div>
                        </div>
                    </el-timeline-item>
                </el-timeline>
            </div>
        </div>
    </div>
</template>

<script>
import { queryDrillMonitorDetail, addSchedule } from "@/api/console/operation.js";
import { mapGetters } from 'vuex'
import BasicInfo from "@/views/task/task-config/components/basic-info.vue"

export default {
    name: 'FaultQuestions',
    components: { BasicInfo },
    props: {
        infos: {
            type: Object,
            default: () => {}
        },
    },
    data() {
        return {
            currentScene: {},
            currentDrillInfo: {},
            basicFields: [
                { prop: 'drillName', label: '演练名称' },
                { prop: 'sceneName', label: '演练场景' },
                { prop: 'currentStatusName', label: '故障状态' },
                { prop: 'description', label: '场景描述' },
            ],
            baseInfo: {},
            drillInfo: {},
            formFields: [
                { prop: 'nodeName', label: '处理节点', type: 'select', options: [
                    {value: '诊断定位', label: '诊断定位'}, {value: '应急处理', label: '应急处理'}, {value: '验证恢复', label: '验证恢复'},]
                },
                { prop: 'time', label: '时间', type: 'date', config: { type: 'datetime', valueFormat: 'yyyy-MM-dd HH:mm:ss' } },
                { prop: 'content', label: '内容', type: 'textarea' },
            ],
            formData: {
                nodeName: '',
                time: '',
                content: '',
            },
            rules: {
                nodeName: [{required: true, message: '此项必填', trigger: 'change'}],
                time: [{required: true, message: '此项必填', trigger: 'change'}],
                content: [{required: true, message: '此项必填', trigger: 'blur'}],
            },
            timelineList: [
                { id: 1, value: '', title: '演练开始', icon: '', type: 'primary', color: '#0bbd87', size: 'large' },
                { id: 2, value: '', title: '注入攻击', icon: '', },
                { id: 3, value: '', title: '诊断定位', icon: '', },
                { id: 4, value: '', title: '应急处理', icon: '', },
                { id: 5, value: '', title: '验证恢复', icon: '', }
            ],
        }
    },
    computed: {
        ...mapGetters(['userId']),
    },
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            this.currentScene = this.infos?.sceneList?.[0] || {}
            queryDrillMonitorDetail(this.currentScene.drillId || '11').then(res => {
                if (res.code == 200) {
                    this.drillInfo = res.result
                    this.baseInfo = {
                        drillName: res.data[0]?.drillName || '',
                        sceneName: this.currentScene.name || '',
                        currentStatusName: res.data[0]?.drillList?.[0]?.currentStatusName || '',
                        description: res.data[0]?.drillList?.[0]?.description || '',
                    }
                    // this.timelineList = res.data[0]?.timeLine || []
                    this.currentDrillInfo = res.data[0]?.drillList?.[0] || {}
                }
            })
        },
        handleClick() {
            const formNode = this.$refs.drillForm?.getRef()
            formNode && formNode.validate(valid => {
                if (valid) {
                    const params = {
                        userId: this.userId || '',
                        topicId: this.$route.query?.topicId || '',
                        trainingId: this.$route.query?.trainingId || '',
                        sceneId: this.currentScene?.id || '',
                        drillRecordId: this.currentDrillInfo?.drillRecordId || '',
                        ...this.formData
                    }
                    addSchedule(params).then(res => {
                        if (res.code == 200) {
                            this.$message.success(res.msg)
                            this.initData()
                        } else {
                            this.$message.error(res.msg)
                        }
                    })
                }
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.fault-questions {
    padding-top: 36px;
    padding: 40px;
    .info-title {
        font-size: 18px;
        padding: 16px 0;
    }
    .bottom-line {
        width: 100%;
        border-bottom: 1px solid #f3f1f1;
    }
    .drill-info {
        margin-top: 24px;
    }
    .info-footer {
        text-align: right;
    }
    .timeline-content {
        flex: 1;
        margin-left: 24px;
        display: flex;
        ::v-deep .el-textarea__inner {
            // width: 350px;
            width: 100%;
        }
        .timeline-desc {
            margin-right: 24px;
        }
        .timeline-desc-right {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            .step-log {
                width: 100%;
                min-height: 260px;
                max-height: 450px;
                border: 1px solid #09B28E;
                border-radius: 4px;
                padding: 4px 16px;
                background-color: #000000;
                color: #ffffff;
                overflow: auto;
            }
        }
        .timeline-desc-item {
            line-height: 24px;
            font-size: 12px;
        }
        .timeline-btn {
            margin-top: 16px;
            display: flex;
            justify-content: space-between;
        }
    }
    .info-time-line {
        margin-top: 24px;
    }
}
</style>