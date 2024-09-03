<template>
    <el-dialog title="环境配置" :fullscreen="true" :visible.sync="dialogVisible" @close="handleClose" :modal="false">
        <div class="table-title">
            {{ `课题${currentSort}：${data.name}` }}
        </div>
        <ex-table
            ref="multipleTable"
            :displayPaping="false"
            :dispaly-row-number="true"
            :column-config="columnConfig"
            :table-fileds="tableFileds"
            :data="tableData"
            height="calc(100 - 200px)"
        >
            <template #btnSlot="{ row }">
                <el-button type="primary" @click="handleConfig(row)">环境配置</el-button>
            </template>
        </ex-table>
        <div class="table-footer">
           <el-button type="primary" @click="handleSave">保 存</el-button>
        </div>
        <!-- 环境配置窗口 -->
        <env-config-dialog
            v-if="envDialogVisible"
            v-model="envDialogVisible"
            :modal="false"
            :data="selectPersonnel"
        />
    </el-dialog>
</template>

<script>
import { saveSupports } from '@/api/task/index.js'
import EnvConfigDialog from './components/env-config-dialog.vue'
export default {
    name: 'EnvConfig',
    components: {
        EnvConfigDialog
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
        basicData: {
            type: Object,
            default: () => {}
        },
        currentSort: {
            type: Number,
            default: 0
        }
    },
    data() {
        return {
            dialogVisible: false,
            tableFileds: [
                // { prop: 'id', label: 'ID', columnConfig: {}},
                { prop: 'userUnit', label: '单位名称', columnConfig: {}},
                { prop: 'userName', label: '姓名', columnConfig: {}},
                { prop: 'userPhone', label: '手机号码', columnConfig: {}},
                { prop: '', label: '操作', slotName: 'btnSlot', columnConfig: {}},
            ],
            columnConfig: {
                minWidth: '180'
            },
            tableData: [],
            envDialogVisible: false,
            selectPersonnel: {}, // 选中配置的人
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
            this.tableData = this.data?.tbTraineesDtos || []
        },
        handleClose() {
            this.$emit('input', false)
        },
        handleConfig(row) {
            this.selectPersonnel = row
            this.envDialogVisible = true
        },
        handleSave() {
            return this.$emit('input', false)
            const params = {
                traineesList: this.tableData.map(v => v.id).join(','),
                trainingId: this.basicData?.id || ''
            }
            saveSupports(params).then(res => {
                if (res.code == 200) {
                    this.$message.success(res.msg)
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.table-title {
    height: 44px;
    font-size: 500;
    line-height: 44px;
    font-size: 18px;
    margin-bottom: 8px;
}
.table-footer {
    margin-top: 24px;
    text-align: center;
}
</style>