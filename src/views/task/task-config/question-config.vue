<template>
    <el-dialog title="课题配置" :fullscreen="true" :visible.sync="dialogVisible" @close="handleClose" :modal="false" :show-close="true">
        <template #title>
            <div class="dialog-title">
                <div>题目配置</div>
                <div class="title-button" @click="handleClose">
                    <i class="el-icon-arrow-left" />返回
                </div>
            </div>
        </template>
        <div class="content">
            <div class="conten-main">
                <!-- 题目类型 -->
                <div class="conten-main-left">
                    <template v-for="typeItem in questionTypeList">
                        <div 
                            v-if="typeItem.display"
                            :key="typeItem.id" 
                            class="question-type-list" 
                            :class="{isActived: typeItem.id===currentQuestionType}" 
                            @click="handleTypeClick(typeItem)"
                        >
                            <div>{{ typeItem.name }}</div>
                            <div>{{ typeItem.total }}</div>
                        </div>
                    </template>
                </div>
                <!-- 题目内容 -->
                <div class="conten-main-right">
                    <!-- 场景基本信息 -->
                    <div class="basic-info">
                        <div class="basic-info-left">
                            <el-row class="basic-item">
                                实验场景名称：{{ data.name || '' }}
                            </el-row>
                            <el-row class="basic-item">
                                实验场景介绍：{{ data.introdution || '' }}
                            </el-row>
                        </div>
                        <div class="basic-info-right">
                            <el-button @click="handleBatchAddQuestion" type="primary">批量导入</el-button>
                            <el-button @click="handleAddQuestion" type="primary">新增题目</el-button>
                        </div>
                    </div>
                    <!-- 题目内容 -->
                    <div v-if="shortAnswerList.length" class="question-content">
                        <!-- <div v-for="(qs, index) in shortAnswerList" :key="index" class="question-list">
                            <div class="question-name">
                                <div class="question-name-check">
                                    <el-checkbox v-model="qs.checked"></el-checkbox>
                                </div>
                                <div class="question-name-desc">
                                   {{ qs.title }}
                                </div>
                            </div>
                            <div class="question-answer">
                                <div class="question-answer-content">
                                    <editor-vue ref="editorVue" class="editor" v-model="qs.answers" :readonly="true"/>
                                </div>
                                <div class="question-answer-btn">
                                    <div class="btn-item"><el-button @click="handleUpdate(qs, index)" type="primary">修改</el-button> </div>
                                    <div class="btn-item"><el-button @click="handleDelete(qs, index)" type="primary">删除</el-button></div>
                                </div>
                            </div>
                        </div> -->
                        <el-collapse>
                            <el-collapse-item
                                v-for="(qs, index) in shortAnswerList" 
                                :key="index" 
                                class="question-list"
                            >   
                                <template slot="title">
                                    <div class="question-name">
                                        <div class="question-name-check">
                                            <el-checkbox v-model="qs.checked">{{ `(${index + 1})`}}</el-checkbox>
                                        </div>
                                        <div class="question-name-desc">
                                            {{ qs.title }}
                                        </div>
                                    </div>
                                </template>
                                <div class="question-answer">
                                    <div class="question-answer-content">
                                        <editor-vue ref="editorVue" class="editor" v-model="qs.answers" :readonly="true"/>
                                    </div>
                                    <div class="question-answer-btn">
                                        <div class="btn-item"><el-button @click="handleUpdate(qs, index)" type="primary">修改</el-button> </div>
                                        <div class="btn-item"><el-button @click="handleDelete(qs, index)" type="primary">删除</el-button></div>
                                    </div>
                                </div>
                            </el-collapse-item>
                        </el-collapse>
                    </div>
                </div>
            </div>
            <div class="conten-footer">
                <el-button type="primary" @click="handleSave">确 定</el-button>
            </div>
        </div>
        <!-- 编辑题目窗口 -->
        <question-config-dialog
            v-if="questionConfigVisible"
            v-model="questionConfigVisible"
            :title="title"
            :modal="false"
            :data="questionItem"
            @on-submit="handleSubmit"
        />
        <!-- 批量导入题目 -->
        <file-import
            v-if="displayFileImport"
            v-model="displayFileImport"
            title="批量导入题目"
            label="批量上传"
            :modal="false"
            :hasTemplate="true"
            @on-close="handleConfigClose"
            @on-submit="handleConfigSubmit"
            @download-template="handleConfigTemplate"
        />
    </el-dialog>
</template>

<script>
import { addQuestions, queryQuestionByScene, deleteQuestions, updateQuestions, exportQuestionTemplate, importQuestions } from '@/api/task/index.js'
import { mapGetters } from 'vuex'
import QuestionConfigDialog from './components/question-config-dialog.vue'
import FileImport from '@/views/components/file-import-dialog/index.vue'
import EditorVue from '@/views/operation/list/editor.vue'
import { puclicDownloadExcel } from "@/api/public";

const questionTypeList = [
    { id: 1, name: '单选题', total: 0, display: false },
    { id: 2, name: '多选题', total: 0, display: false },
    { id: 3, name: '判断题', total: 0, display: false },
    { id: 4, name: '填空题', total: 0, display: false },
    { id: 5, name: '实操题', total: 0, display: false },
]
export default {
    name: 'EnvConfig',
    components: {
        QuestionConfigDialog,
        FileImport,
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
        },
        currentSort: {
            type: Number,
            default: 0
        }
    },
    computed: {
        ...mapGetters(["userName", "userId"]),
    },
    data() {
        return {
            questionTypeList,
            dialogVisible: false,
            questionConfigVisible: false,
            title: '新增题目',
            currentQuestionType: 5,
            questionItem: {},
            // 简答题列表
            shortAnswerList: [
                // {
                //     title: 'ggggggggggggggggggggggggggggggggg', // 题目名称
                //     answers: 'hhhhhhhhhhhhhhhhhhhhhhhhhhhhh', // 参考答案
                //     questionSetter: '01', // 题目录入人 id
                //     questionSetterName: '张三', // 题目录入人 名称
                //     ratingPerson: '李四', // 题目评分人 id
                //     ratingPersonName: '李四', // 题目评分人名称
                //     score: 30, // 分值
                //     timeConsuming: 30, // 预计耗时
                //     judgmentCriteria: 'hhhhhhhhhhhhhhhh', // 评判标准
                // }
            ], 
            editType: 'add',
            displayFileImport: false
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
        this.getQuestionsList()
    },
    methods: {
        getQuestionsList() {
            queryQuestionByScene({sceneId: this.data?.id || ''}).then(res => {
                this.shortAnswerList = res.data || []
                this.questionTypeList[4].total = this.shortAnswerList.length
            })
        },
        handleClose() {
            this.$emit('input', false)
            this.$emit('on-close', false)
        },
        handleTypeClick(typeItem) {
            return
            this.currentQuestionType = typeItem.id
        },
        // 新增简答题题目
        handleAddQuestion() {
            this.title = '新增实操题',
            this.questionItem = {
                title: '', // 题目名称
                answers: '', // 参考答案
                questionSetter: this.userId, // 题目录入人 id
                questionSetterName: this.userName, // 题目录入人 名称
                ratingPerson: [], // 题目评分人 id
                ratingPersonName: '', // 题目评分人名称
                score: 10, // 分值
                timeConsuming: 10, // 预计耗时
                judgmentCriteria: '', // 评判标准
                type: this.currentQuestionType
            }
            this.editType = 'add'
            this.questionConfigVisible = true
        },
        handleBatchAddQuestion() {
            this.displayFileImport = true
        },
        handleSubmit(rowData) {
            const params = {
                ...rowData,
                sceneId: this.data?.id || '',
            }
            const questionsFun = this.editType === 'add' ? addQuestions : updateQuestions
            questionsFun(params).then(res => {
                if (res.code == 200) {
                    this.questionConfigVisible = false
                    this.$message.success(res.msg)
                    this.getQuestionsList()
                } else {
                    this.$message.error(res.msg)
                }
            })
            
        },
        handleUpdate(qs, index) {
            this.title = '修改实操题',
            this.questionItem = {
                id: qs.id, // 题目id
                title: qs.title, // 题目名称
                answers: qs.answers, // 参考答案
                questionSetter: this.userId, // 题目录入人 id
                questionSetterName: this.userName, // 题目录入人
                ratingPerson: (qs?.questionJudgeDtoList || []).map(v => v.judgeId), // 题目评分人 id
                ratingPersonName: qs.ratingPersonName, // 题目评分人
                score: qs.score, // 分值
                timeConsuming: qs.timeConsuming, // 预计耗时
                judgmentCriteria: qs.judgmentCriteria, // 评判标准
            }
            this.editType = 'update'
            this.questionConfigVisible = true
        },
        handleDelete(qs, index) {
            this.$open("删除确认", "确定删除题目？", () => {
                deleteQuestions({id: qs.id || ''}).then(res => {
                    if (res.code == 200) {
                        this.$message.success(res.msg)
                        this.getQuestionsList()
                    } else {
                        this.$message.error(res.msg)
                    }
                })
            });
        },
        handleSave() {
            this.$emit('input', false)
            this.$emit('on-close', false)
        },
        // 题目批量导入模板下载
        handleConfigTemplate() {
            exportQuestionTemplate().then(res => {
                const { data, fileName } = res
                if(data.type === 'application/json') return this.$message.error('文件导出异常，请联系管理员')
                puclicDownloadExcel(data, fileName);
            })
        },
        // 题目批量导入
        handleConfigSubmit(fileList) {
            const formData = new FormData()
            formData.append("userId", this.userId || "");
            formData.append("sceneId", this.data?.id || '');
            (fileList || []).forEach((item) => {
                formData.append("excel", item.raw)
            });
            importQuestions(formData).then(res => {
                if (res.code == 200) {
                    this.displayFileImport =false
                    this.$message.success(res.msg)
                    this.getQuestionsList()
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
        // 题目批量导入窗口关闭
        handleConfigClose() {
            this.displayFileImport = false
        },
    }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body {
    height: calc(100% - 56px);
    padding: 0;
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
.content {
    height: 100%;
    background-color: rgb(215, 215, 215);
    // background-color: #ffffff;
    padding: 16px 10%;
    overflow: auto;
}
.conten-main {
    // height: calc(100% - 50px);
    // display: flex;
    .conten-main-left {
        // width: 250px;
        width: 0;
        .question-type-list {
            width: 200px;
            height: 44px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #ffffff;
            padding: 8px 16px;
            margin-bottom: 16px;
            cursor: pointer;
            &.isActived {
                background-color: #09B28E;
                color: #ffffff;
            }
        }
    }
    .conten-main-right {
        flex: 1;
        .basic-info {
            display: flex;
            .basic-info-left {
                flex: 1;
                .basic-item {
                    height: 32px;
                    line-height: 32px;
                    font-size: 16px;
                }
            }
            .basic-info-right {

            }
        }
        .question-content {
            // height: calc(100% - 65px);
            // overflow: auto;
            padding: 8px 0;
            ::v-deep .el-collapse-item__header {
                height: auto;
                min-height: 44px;
            }
            .question-list {
                .question-name {
                    background-color: #ffffff;
                    display: flex;
                    align-items: flex-start;
                    padding: 8px;
                    .question-name-check {
                        line-height: 22px;
                    }
                    .question-name-desc {
                        line-height: 22px;
                        margin-left: 16px;
                    }
                }
                .question-answer {
                    display: flex;
                    justify-content: space-between;
                    min-height: 120px;
                    padding: 0 16px;
                    .question-answer-content {
                        flex: 1;
                        padding: 8px 16px;
                        .editor {
                           ::v-deep .edit-content {
                                min-height: 0;
                            }
                        }
                    }
                    .question-answer-btn {
                        display: flex;
                        flex-direction: column;
                        padding: 8px 0;
                        .btn-item {
                            margin-bottom: 16px;
                        }
                    }
                }
            }
        }
    }
}
.conten-footer {
    margin-top: 12px;
    text-align: center;
}
</style>