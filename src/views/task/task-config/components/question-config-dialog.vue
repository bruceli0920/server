<template>
    <el-dialog :title="title" width="80%" :visible.sync="dialogVisible" @close="handleClose" :modal="modal" top="3vh">
        <div class="content">
            <ex-form
                ref="questionForm"
                class="form-content"
                :fields="fields"
                :model="rowData"
                label-suffix="："
                label-width="160px"
                :rules="rules"
            >
                <template #questionSetterName="{ data }">
                    <el-form-item :prop="data.prop" :label="data.label" :label-width="data.labelWidth || '160px'">
                        <div>{{ rowData.questionSetterName }}</div>
                    </el-form-item>
                </template>
                <template #answer="{ data }">
                    <el-form-item :prop="data.prop" :label="data.label" :label-width="data.labelWidth || '160px'">
                        <editor-vue ref="editorVue" class="editor" v-model="rowData.answers" />
                    </el-form-item>
                </template>
            </ex-form>
        </div>
        <span slot="footer" class="dialog-footer">
            <el-button @click="handleClose">取 消</el-button>
            <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </span>
    </el-dialog>
</template>
<script>
import _ from "lodash";
import editorVue from '@/views/operation/list/editor.vue'
import { getRatingPerson } from '@/api/task/index.js'

export default {
    name: 'QuestionConfigDialog',
    components: {
        editorVue
    },
    props: {
        value: {
            type: Boolean,
            default: false
        },
        modal: {
            type: Boolean,
            default: true
        },
        title: {
            type: String,
            default: '新增简答题'
        },
        data: {
            type: Object,
            default: () =>{}
        }
    },
    data() {
        return {
            dialogVisible: false,
            fields: [
                { prop: "title", label: "题目名称", type: "input" },
                { prop: "answers", label: "参考答案", slotName: 'answer' },
                // { prop: "timeConsuming", label: "预计耗时", type: 'input', config: { type: 'number' }, span: 12 },
                { prop: "score", label: "分值", type: 'input', config: { type: 'number' }, span: 12 },
                { prop: "questionSetterName", label: "题目录入人", slotName: 'questionSetterName' },
                { prop: "ratingPerson", label: "题目评分人", type: "select", options: [], optionConfig: { value: 'id', label: 'userName' }, config: { multiple: true } },
                { prop: "judgmentCriteria", label: "评判标准", type: "textarea" },
            ],
            rowData: {
                title: '', // 题目名称
                answers: '', // 参考答案
                questionSetter: '', // 题目录入人 id
                questionSetterName: '', // 题目录入人 名称
                ratingPerson: '', // 题目评分人 id
                ratingPersonName: '', // 题目评分人名称
                score: 0, // 分值
                // timeConsuming: 0, // 预计耗时
                judgmentCriteria: '', // 评判标准
            },
            rules: {
                title:  [{ required: true, message: "请选择资源类型", trigger: "chenge" }],
                answers: [{ required: true, message: "请输入答案", trigger: "blur" }],
                // timeConsuming: [{ required: true, message: "请输入预计耗时,单位分", trigger: "blur" }],
                score: [{ required: true, message: "请输入分值", trigger: "blur" }],
                questionSetterName: [{ required: true, message: "请选择题目录入人", trigger: "blur" }],
                ratingPerson: [{ required: true, message: "请输选择题目评分人", trigger: "change" }],
            },
            ratingPersonList: []
        }
    },
    computed: {
        ratingPersonName() {
            const select =  this.ratingPersonList.find(v => v.id === this.rowData.ratingPerson)
            return select ? select.label : ''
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
    methods: {
        initData() {
            this.rowData = _.cloneDeep(this.data)
            getRatingPerson().then(res => {
                this.ratingPersonList = res.data || []
                const selectField = this.fields.find(v => v.prop === 'ratingPerson')
                if (selectField) selectField.options = this.ratingPersonList
                // this.fields[4].options = this.ratingPersonList
            })
        },
        handleClose() {
            this.$emit('input', false)
            this.$emit('on-close', false)
        },
        handleSubmit() {
            const refNode = this.$refs?.questionForm?.getRef()
            refNode && refNode.validate((valid) => {
                if (valid) {
                    this.rowData.ratingPersonName = []
                    this.rowData.questionJudgeDtoList = (this.rowData?.ratingPerson || []).map(v => {
                        const select =  this.ratingPersonList.find(p => p.id === v)
                        const judgeName = select?.userName || ''
                        this.rowData.ratingPersonName.push(judgeName)
                        return {
                            judgeId: v,
                            judgeName
                        }
                    })
                    this.$emit('on-submit', this.rowData)
                    // this.$emit('input', false)
                }
            })
            
        }
    }
}
</script>
<style lang="scss" scoped>
.content {
    padding: 24px;
}
.editor {
  z-index: 9999;
  background-color: #ffffff;
}
::v-deep .el-dialog__body {
    padding: 0;
    max-height: calc(100vh - 6vh - 130px);
    overflow: auto;
}
</style>