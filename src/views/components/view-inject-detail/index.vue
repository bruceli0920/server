<template>
    <el-dialog append-to-body title="注入详情" :visible.sync="dialogVisible" @close="handleClose" custom-class="court-detail" top="2vh" width="80%">
        <template v-if="sceneInfo && sceneInfo.length">
            <div class="main-left">
                <div 
                    v-for="scene in sceneInfo" 
                    :key="scene.sceneId" 
                    class="scene-item" 
                    :class="{'is-actived': scene.sceneId === selectSceneId}"
                    @click="handleScnenClick(scene)"
                >
                    <el-tooltip v-if="showTooltip(scene)" :content="scene.sceneName" placement="top-start" effect="dark">
                        <span class="scene-label">{{ scene.sceneName }}</span>
                    </el-tooltip>
                    <span v-else class="scene-label">{{ scene.sceneName }}</span>
                </div>
            </div>
            <div class="main">
                <!-- 基本信息 -->
                <div class="main-item">
                    <basic-info :data="basicData" :fields="basicInfoFields" title="基本信息" :show-close="false">
                        <template #sceneTemplate={data}>
                            <div class="scene-template">
                                <div>{{ basicData[data.prop]}}</div>
                                <div class="scene-template-info">
                                    <!-- <div class="scene-template-item">
                                        <el-progress type="circle" percentage="100" width="80"></el-progress>
                                        <div class="scene-template-desc">
                                            <div>注入攻击</div>
                                            <div>00:31:22</div>
                                        </div>
                                    </div>
                                    <div class="scene-template-item">
                                        <el-progress type="circle" percentage="100" width="80"></el-progress>
                                        <div class="scene-template-desc">
                                            <div>诊断定位</div>
                                            <div>00:31:22</div>
                                        </div>
                                    </div> -->
                                    <div v-for="chart in chartList" :key="chart.scheduleId" class="scene-template-item">
                                        <el-progress type="circle" :percentage="chart.percentage" :width="80"></el-progress>
                                        <div class="scene-template-desc">
                                            <div>{{ chart.progressName }}</div>
                                            <div>{{ chart.sumTime }}(s)</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </template>
                        <template #environmentName>
                            <span>{{ basicData.environmentName.join(',') }}</span>
                        </template>
                    </basic-info>
                </div>
                <!-- 演练详情 -->
                <div class="main-item">
                    <div class="main-item-title">
                        <div class="title">演练详情</div>
                        <el-button type="primary" @click="handleStopDrill">终止</el-button>
                    </div>
                    <div class="main-item-content">
                        <!-- <el-timeline>
                            <el-timeline-item 
                                v-for="item in timelineList" 
                                :key="item.id"
                                :icon="item.icon"
                            >
                                <div class="timeline-title">{{ item.title }}</div>
                                <div class="timeline-content">
                                    <div class="timeline-desc">
                                        <div class="timeline-desc-item">执行时间：13:05:31</div>
                                        <div class="timeline-desc-item">状态：已完成</div>
                                        <div class="timeline-desc-item">耗时：2s</div>
                                    </div>
                                    <div class="timeline-desc timeline-desc-right">
                                        <div v-if="item.id === 2">
                                            <el-input type="textarea" :rows="4" v-model="item.value"></el-input>
                                        </div>
                                        <div class="timeline-btn">
                                            <el-button v-if="item.id === 2" type="primary">检 查</el-button>
                                            <el-button v-if="item.id === 2" type="primary">回 退</el-button>
                                            <el-button v-if="item.id === 3" type="primary">填写结果</el-button>
                                        </div>
                                    </div>
                                </div>
                            </el-timeline-item>
                        </el-timeline> -->

                        <el-steps direction="vertical" :active="activeIndex">
                            <el-step v-for="item in timelineList" :key="item.scheduleId" :title="item.progressName">
                                <template #description>
                                    <div class="timeline-content">
                                        <div class="timeline-desc">
                                            <div class="timeline-desc-item">执行时间：{{ item.tiem || '--'}}</div>
                                            <div class="timeline-desc-item">状态：{{ item.runStatus || '--' }}</div>
                                            <div class="timeline-desc-item">耗时：{{ item.sumTime || '--' }}</div>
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
                                                <!-- <el-button v-if="item.progressName == '诊断定位'" size="small" type="primary" @click="handleFillResult(item)">填写结果</el-button> -->
                                            </div>
                                        </div>
                                    </div>
                                </template>
                            </el-step>
                        </el-steps>
                    </div>
                </div>
                <!-- 演练结果 -->
                <div class="main-item">
                    <div class="main-item-title">
                        <div class="title">演练结果</div>
                    </div>
                    <div class="main-item-content content-form">
                        <ex-form
                            ref="resultForm"
                            :fields="resultFields"
                            :model="resultData"
                            label-suffix="："
                            label-width="160px"
                            :rules="resultRules"
                        />
                    </div>
                </div>
            </div>
        </template>
        <div v-else class="empty-info" @click="resultdDalogVisible=false">暂无数据</div>
        <span slot="footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="handleSave">保存</el-button>
        </span>
        <el-dialog title="新增结果" :visible.sync="resultdDalogVisible" :modal="false" top="2vh" @close="closeResultDalog">
            <div class="add-result-form">
                <ex-form
                    ref="addResultForm"
                    :fields="addResultFileds"
                    :model="addResultData"
                    label-suffix="："
                    label-width="120px"
                    :rules="addResultRules"
                >
                    <template #checkExplain={data}>
                        <el-form-item :prop="data.prop" :label="data.label" :label-width="data.labelWidth || '120px'">
                            <editor-vue ref="editorVue" class="editor" v-model="addResultData.checkExplain" v-bind="data.config"/>
                        </el-form-item>
                    </template>
                    <template #addParams={data}>
                        <!-- <div class="add-params">
                            <div :style="{ width: data.labelWidth || '120px'}" class="params-label">{{ data.label }}：</div>
                            <div class="params-content">
                                <el-form-item v-for="(paramsItem) in addParamsFields" :key="paramsItem.key" :prop="paramsItem.prop" class="params-content-item">
                                    <el-select v-model="paramsItem.prop" v-bind="paramsItem.config" v-on="paramsItem.eventConfig">
                                        <el-option v-for="op in paramsItem.options" :key="op.value" :value="op.value" :label="op.label"></el-option>
                                    </el-select>
                                    <div class="params-input"><el-input v-model="addResultData[paramsItem.prop]"></el-input></div>
                                    <div class="params-delete" @click="deleteParams(paramsItem)"><i class="el-icon-delete"></i></div>
                                </el-form-item>
                                 <div class="params-btn">
                                    <el-button class="params-btn-item" @click="handleAddParams">新增</el-button>
                                </div>
                            </div>
                        </div> -->
                        <div class="add-params">
                            <div :style="{ width: data.labelWidth || '120px'}" class="params-label">{{ data.label }}：</div>
                            <div class="params-content">
                                <el-form
                                    :model="addParamsData"
                                    :rules="addParamsRules"
                                >
                                    <el-row v-for="(paramsItem) in addParamsFields" :key="paramsItem.key" class="params-content-item">
                                        <el-select v-model="paramsItem.prop" v-bind="paramsItem.config" v-on="paramsItem.eventConfig">
                                            <el-option v-for="op in paramsItem.options" :key="op.value" :value="op.value" :label="op.label"></el-option>
                                        </el-select>
                                        <div class="params-input"><el-input v-model="addResultData[paramsItem.prop]"></el-input></div>
                                        <div class="params-delete" @click="deleteParams(paramsItem)"><i class="el-icon-delete"></i></div>
                                    </el-row>
                                </el-form>
                                 <div class="params-btn">
                                    <el-button class="params-btn-item" @click="handleAddParams">新增</el-button>
                                </div>
                            </div>
                        </div>
                    </template>
                </ex-form>
            </div>
            <span slot="footer">
                <el-button @click="resultdDalogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSaveResult">保存</el-button>
            </span>
        </el-dialog>
    </el-dialog>
</template>

<script>
import BasicInfo from '@/views/task/task-config/components/basic-info.vue'
import api from "@/api/topic"
import EditorVue from '@/views/operation/list/editor.vue'
export default {
    name: 'ViewInjectDetail',
    components: {
        BasicInfo,
        EditorVue
    },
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
            selectSceneId: '',
            dialogVisible: false,
            basicInfoFields: [
                { prop: 'sceneName', label: '演练名称' },
                { prop: 'runStatusName', label: '当前状态' },
                { prop: 'purpose', label: '现象描述' },
                { prop: 'environmentName', label: '演练环境', slotName: 'environmentName' },
                { prop: 'runDate', label: '演练时间' },
                { prop: 'userName', label: '演练人员' },
                { prop: 'driveTemplateName', label: '场景模板', slotName: 'sceneTemplate' },
            ],
            basicData: {},
            timelineList: [
                { id: 1, value: '', title: '演练开始', icon: '', type: 'primary', color: '#0bbd87', size: 'large' },
                { id: 2, value: '', title: '注入攻击', icon: '', },
                { id: 3, value: '', title: '诊断定位', icon: '', },
                { id: 4, value: '', title: '应急处理', icon: '', },
                { id: 5, value: '', title: '验证恢复', icon: '', }
            ],
            resultFields: [
                {
                    prop: "effective",
                    label: "注入有效",
                    minWidth: "220",
                    type: "select",
                    options: [ { value: '有效', label: '有效' }, { value: '无效', label: '无效' }],
                    config: { filterable: true },
                    span: 12,
                },
                { 
                    prop: "expected", 
                    label: "注入是否符合预期", 
                    minWidth: "220", 
                    type: "select",
                    options: [ { value: '是', label: '是' }, { value: '否', label: '否' }],
                    config: { filterable: true },
                    span: 12,
                },
                {
                    prop: "injectTime", 
                    label: "注入耗时(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "diagnosisTime", 
                    label: "诊断耗时(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "emergencyTime", 
                    label: "应急耗时(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "verifyTime", 
                    label: "验证耗时(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "positionTime", 
                    label: "定位时长(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "recoverTime", 
                    label: "恢复时长(s)", 
                    minWidth: "220", 
                    type: "inputNumber",
                    config: { filterable: true, min: 0 },
                    span: 12,
                },
                {
                    prop: "standard",
                    label: "5-10是否达标",
                    minWidth: "220",
                    type: "select",
                    options: [ { value: '是', label: '是' }, { value: '否', label: '否' }],
                    config: { filterable: true },
                    span: 12,
                },
                {
                    prop: "summarize",
                    label: "演练总结",
                    minWidth: "220",
                    type: "textarea",
                    config: { filterable: true, autosize: { minRows: 4, maxRows: 8} },
                    span: 24,
                },
            ],
            resultData: {
                effective: '',
                expected: '',
                injectTime: '',
                diagnosisTime: '',
                emergencyTime: '',
                verifyTime: '',
                positionTime: '',
                recoverTime: '',
                standard: '',
                summarize: '',
            },
            resultRules: {
                effective: [{ required: true, message: '此项必填', trigger: 'change'}],
                expected: [{ required: true, message: '此项必填', trigger: 'change'}],
                injectTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                diagnosisTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                emergencyTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                verifyTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                positionTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                recoverTime: [{ required: true, message: '此项必填', trigger: 'change'}],
                standard: [{ required: true, message: '此项必填', trigger: 'change'}],
            },
            sceneInfo: [],
            resultdDalogVisible: false,
            currentStepItem: null,
            addResultFileds: [
                {
                    prop: "stepName", 
                    label: "步骤名称", 
                    minWidth: "220", 
                    type: "input",
                    config: { filterable: true },
                },
                {
                    prop: "stepMethod", 
                    label: "执行方式", 
                    minWidth: "220", 
                    type: "select",
                    config: { filterable: true },
                    options: [
                        { value: '1', label: 'CLI命令'},
                        { value: '2', label: '非CLI命令'}
                    ],
                    eventConfig: { change: (val) => this.stepMethodChange(val)}
                },
                {
                    prop: "checkExplain", 
                    label: "步骤说明", 
                    slotName: 'checkExplain'
                },
            ],
            addResultData: {
                stepName: '',
                stepMethod: '',
                checkExplain: '',
            },
            addResultRules: {
                stepName: [{required: true, message: '此项必填', trigger: 'blur'}],
                stepMethod: [{required: true, message: '此项必填', trigger: 'change'}],
                checkExplain: [{required: true, message: '此项必填', trigger: 'blur'}],
            },
            activeIndex: 0,
            addParamsFields: [],
            addParamsData: {},
            addParamsRules: {},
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
        chartList() {
            const totalTime = (this.timelineList || []).reduce((beforTotal, currentItem) => {
                const tiem = currentItem.sumTime ? Number(currentItem.sumTime) : 0
                return beforTotal + tiem
            }, 0)
            return (this.timelineList || []).filter((v, index) => {
                v.percentage = Number(v.sumTime ? ((v.sumTime / totalTime) * 100).toFixed(2) : 0)
                return index <= 1
            })
        },
    },
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            api.querythirdscenedetail({ trainingTopicPracticeId: this.data?.trainingTopicPracticeId || '' }).then(res => {
                if (res.code == 200) {
                    this.sceneInfo = res.data || []
                    this.setInfo(this.sceneInfo[0])
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
        setInfo(sceneItem) {
            this.selectSceneId = sceneItem.sceneId
            this.basicData = sceneItem
            this.timelineList = sceneItem.drillSchedule || []
            const lastIndex = this.timelineList.findLastIndex(v => v.runStatus === '已完成')
            this.activeIndex = lastIndex === -1 ? 1 : lastIndex + 1
            for(let key in this.resultData) {
                this.resultData[key] = sceneItem[key]
            }
        },
        handleClose() {
            this.$emit('input', false)
            this.$emit('on-close', false)
        },
        handleScnenClick(scene) {
            this.selectSceneId = scene.sceneId
            this.setInfo(scene)
        },
        showTooltip(scene) {
            return !!scene.sceneName && scene.sceneName.length >= 18
        },
        
        // 终止演练
        handleStopDrill() {
            const selectScene = this.sceneInfo.find(v => v.sceneId === this.selectSceneId)
            this.$open(
                '终止确认',
                '是否确认终止演练？',
                () => {
                    api.stopDrill({ drillId: selectScene.id}).then(res => {
                        if (res.code == 200) {
                            this.$message.success(res.msg)
                            this.initData()
                        } else {
                            this.$message.error(res.msg)
                        }
                    })
                }
            )
        },
        // 检查
        handleCheck(item) {
            const selectScene = this.sceneInfo.find(v => v.sceneId === this.selectSceneId)
            this.$open(
                '检查确认',
                '是否确认检查？',
                () => {
                    api.executeCheck({ drillId: selectScene.id}).then(res => {
                        if (res.code == 200) {
                            this.$message.success(res.msg)
                            this.initData()
                        } else {
                            this.$message.error(res.msg)
                        }
                    })
                }
            )
        },
        // 回退
        handleFallBack(item) {
            const selectScene = this.sceneInfo.find(v => v.sceneId === this.selectSceneId)
            this.$open(
                '回退确认',
                '是否确认回退？',
                () => {
                    api.executeRestore({ drillId: selectScene.id}).then(res => {
                        if (res.code == 200) {
                            this.$message.success(res.msg)
                            this.initData()
                        } else {
                            this.$message.error(res.msg)
                        }
                    })
                }
            )
        },
        // 填写结果
        handleFillResult(item) {
            this.currentStepItem = item
            this.resultdDalogVisible = true
        },
        // 保存
        handleSave() {
            const formNode = this.$refs.resultForm?.getRef()
            let flag = false
            formNode && formNode.validate(valid => {
                flag = valid
            })
            if (!flag) return
            const selectScene = this.sceneInfo.find(v => v.sceneId === this.selectSceneId)
            const params = {
                id: selectScene.id || '', // 演练id
                drillName: selectScene.sceneName,
                runStatus: selectScene.runStatus,
                runStatusName: selectScene.runStatusName,
                purpose: selectScene.purpose,
                nowRun: selectScene.nowRun,
                runDate: selectScene.runDate,
                driveTemplateId: selectScene?.driveTemplate?.[0]?.id || '',
                employees: selectScene?.users || [],
                ...this.resultData
            }
            api.updateDrill(params).then(res => {
                if (res.code == 200) {
                    this.$message.success(res.msg)
                    this.dialogVisible = false
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
        handleSaveResult() {
            const formNode = this.$refs.addResultForm?.getRef()
            let flag = false
            formNode && formNode.validate(valid => {
                flag = valid
            })
            if (!flag) return
            // {"drillId":1,"scheduleId":1,"result":[{"stepName":"步骤名称","stepMethod":"步骤执行方式","checkExplain":"内容"}]} ------- // drillId-演练ID；scheduleId-演练进度ID；result-演练结果
            const selectScene = this.sceneInfo.find(v => v.sceneId === this.selectSceneId)
            const params = {
                drillId: selectScene.id || '',
                scheduleId: this.currentStepItem.scheduleId || '',
                result: [this.addResultData]
            }
            api.saveResult(params).then(res => {
                if (res.code == 200) {
                    this.$message.success(res.msg)
                    this.dialogVisible = false
                    this.initData()
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
        stepMethodChange(val) {
            if (val == 1) {
                // 如果选择执行方式为CLI命令
                this.configAddReultInfo()
            } else {
                this.deleteAddResultField('CLI')
                this.deleteAddResultField('addParams')
                this.addParamsFields.forEach(v => {
                    delete this.addResultData[v.key]
                    delete this.addResultRules[v.key]
                })
                this.addParamsFields = []
            }
        },
        configAddReultInfo() {
            // 发生信息变更的字段索引
            const changeFieldIndex = this.addResultFileds.findIndex(v => v.prop === 'stepMethod')
            if(changeFieldIndex === -1) return
            const select = this.addResultFileds.find(v => v.prop === 'CLI')
            if (select) return
            this.addAddResultField('CLI', changeFieldIndex + 1)
            this.addAddResultField('addParams', changeFieldIndex + 1 + 1)
        },
        addAddResultField(prop, postionIndex) {
            if (prop === 'CLI') {
                this.addResultFileds.splice(postionIndex, 0, {
                    prop: prop, 
                    label: "CLI命令", 
                    minWidth: "220", 
                    type: "select",
                    config: { filterable: true },
                    options: [
                        { value: '1', label: 'CLI命令'},
                        { value: '2', label: '非CLI命令'}
                    ]
                })
                this.$set(this.addResultData, 'CLI', '')
                this.$set(this.addResultRules, 'CLI', [{required: true, message: '此项必填', trigger: 'change'}])
            } else {
                this.addResultFileds.splice(postionIndex, 0, {
                    prop: prop, 
                    label: "选择参数", 
                    minWidth: "220", 
                    slotName: prop
                })
            }
            
        },
        deleteAddResultField(prop) {
            // 需要清理的字段索引
            const clearFieldIndex = this.addResultFileds.findIndex(v => v.prop === prop)
            if(clearFieldIndex === -1) return
            this.addResultFileds.splice(clearFieldIndex, 1)
            delete this.addResultData?.[prop]
            delete this.addResultRules?.[prop]
        },
        resetAddReultInfo() {
            this.addResultFileds = [
                {
                    prop: "stepName", 
                    label: "步骤名称", 
                    minWidth: "220", 
                    type: "input",
                    config: { filterable: true },
                },
                {
                    prop: "stepMethod", 
                    label: "执行方式", 
                    minWidth: "220", 
                    type: "select",
                    config: { filterable: true },
                    options: [
                        { value: '1', label: 'CLI命令'},
                        { value: '2', label: '非CLI命令'}
                    ],
                    eventConfig: { change: (val) => this.stepMethodChange(val)}
                },
                {
                    prop: "checkExplain", 
                    label: "步骤说明", 
                    slotName: 'checkExplain'
                },
            ]
            this.addResultData = {
                stepName: '',
                stepMethod: '',
                checkExplain: '',
            }
            this.addResultRules = {
                stepName: [{required: true, message: '此项必填', trigger: 'blur'}],
                stepMethod: [{required: true, message: '此项必填', trigger: 'change'}],
                checkExplain: [{required: true, message: '此项必填', trigger: 'blur'}],
            }
        },
        closeResultDalog() {
            this.$refs.addResultForm.getRef().clearValidate()
            this.$refs.addResultForm.getRef().resetFields()
            this.addResultData = {
                stepName: '',
                stepMethod: '',
                checkExplain: '',
            }
        },
        handleAddParams() {
            const key = this.$uuid()
            this.addParamsFields.push({
                key,
                prop: key, 
                label: "", 
                minWidth: "220", 
                type: "select",
                config: { filterable: true },
                options: [
                    { value: '1', label: '--host'},
                ],
                eventConfig: { change: (val) => this.addParamsChange(val, key)}
            })
            this.$set(this.addParamsRules, key, [{required: true, message: '此项必填', trigger: 'change'}])
            this.$set(this.addParamsData, key, '')
        },
        addParamsChange(val, key) {
            this.$set(this.addResultRules, val, [{required: true, message: '此项必填', trigger: 'change'}])
            const selectField = this.addParamsFields.find(v => v.key === key)
            if (selectField) {
                this.$set(this.addResultData, val, '')
            }
        },
        deleteParams(item) {
            const deleteIndex = this.addParamsFields.findIndex(v => v.key === item.key)
            if (deleteIndex !== -1) {
                this.addParamsFields.splice(deleteIndex, 1)
            }
        }
    },
}
</script>

<style lang="scss" scoped>
::v-deep .court-detail {
    .el-dialog__body {
        height: calc(95vh - 124px);
        padding: 0;
        overflow: hidden;
        display: flex;
        justify-content: space-between;
        padding: 8px;
    }
}
.main-left {
    width: 300px;
    height: 100%;
    overflow: auto;
    padding: 16px;
    border: 1px solid #EEEEEE;
    .scene-item {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 44px;
        border: 1px solid #EEEEEE;
        box-sizing: border-box;
        margin-bottom: 16px;
        padding: 4px;
        border-radius: 4px;
        cursor: pointer;
        &:hover {
            border-color: #09B28E;
            color: #09B28E;
        }
        &.is-actived {
            border-color: #09B28E;
            color: #09B28E;
        }
    }
    .scene-label {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
}
.main {
    width: calc(100% - 310px);
    height: 100%;
    padding: 8px 16px;
    overflow: auto;
    .main-item {
        width: 100%;
        border-bottom: 1px solid #999999;
        margin-top: 8px;
        &:last-child {
            border-bottom: none;
        }
        &:first-child {
            margin-top: 0;
        }
        .scene-template {
            width: 100%;
            .scene-template-info {
                display: flex;
                align-items: center;
                margin-top: 16px;
                position: relative;
                left: -60px;
            }
            .scene-template-item {
                margin-right: 48px;
                display: flex;
                align-items: center;
            }
            .scene-template-desc {
                margin-left: 16px;
            }
        }
        .main-item-title {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            .title {
                height: 44px;
                line-height: 44px;
                font-size: 18px;
                font-weight: bolder;
            }
        }
        .main-item-content {
            ::v-deep .el-timeline-item__content {
                display: flex;
                align-items: baseline;
            }
            ::v-deep .el-step.is-vertical .el-step__main {
                display: flex;
                align-items: baseline;
            }
            ::v-deep .el-step.is-vertical .el-step__title {
                font-size: 12px;
            }
            ::v-deep .el-step__description {
                flex: 1;
                margin-bottom: 16px;
            }
            .timeline-title {
                font-weight: 600;
                font-size: 12px;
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
        }
        .content-form {
            ::v-deep .el-input__inner {
                height: 40px;
                line-height: 40px;
            }
        }
    }
}
.empty-info {
    width: 100%;
    height: 80px;
    line-height: 80px;
    color: #999999;
    text-align: center;
}
.add-result-form {
    padding: 32px;
    overflow: auto;
    .add-params {
        display: flex;
        .params-label {
            text-align: right;
            padding-right: 12px;
            line-height: 40px;
        }
        .params-content {
            flex: 1;
            align-content: center;
            .params-content-item {
                display: flex;
                align-items: center;
                margin-bottom: 22px;
                ::v-deep .el-form-item__content {
                    display: flex;
                }
            }
            .params-input {
                flex: 1;
                margin: 0 16px;
            }
            .params-delete {
                display: flex;
                align-items: center;
                cursor: pointer;
                &:hover {
                    color: #09B28E;
                }
            }
        }
        .params-btn {
            width: 100%;
            margin-bottom: 22px;
            .params-btn-item {
                width: 100%;
            }
        }
    }
}
.w-e-full-screen-container {
    max-height: none !important;
}
</style>