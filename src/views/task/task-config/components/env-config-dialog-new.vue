<template>
    <el-dialog title="环境配置信息" width="40%" :visible.sync="dialogVisible" @close="handleClose" :modal="modal" top="6vh">
        <!-- <el-row class="row-item header">
            <div class="title">人员：{{ data.userName }}</div>
            <el-button @click="handleAddConfig" type="primary">新 增</el-button>
        </el-row> -->
        <el-row class="row-item main">
            <div v-if="!personnelConfigList || !personnelConfigList.length" class="is-empty">暂无数据</div>
            <div v-for="(item,index) in personnelConfigList" :key="index" class="config-list">
                <div class="config-content">
                    <el-form :model="item" :rules="rules" ref="ruleForm" label-width="100px">
                        <el-row>
                            <el-col :span="24">
                                <el-form-item prop="userName" label="人员名称">
                                    <el-input v-model="data.userName" placeholder="" readonly disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="24">
                                <el-form-item prop="accountName" label="实验类别">
                                    <el-select v-model="item.category" placeholder="请选择资源类型" disabled>
                                        <el-option v-for="op in resourcesTypeList" :key="op.id" :label="op.name" :value="op.id" :disabled="setDisabled(op)"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                             <el-col :span="24">
                                <el-form-item prop="systemName" label="系统名称">
                                    <el-input v-model="item.systemName" placeholder="" readonly disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="24">
                                <el-form-item prop="accountName" label="账号">
                                    <el-input v-model="item.accountName" placeholder="请输入账号"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="24">
                                <el-form-item prop="accountPassword" label="密码">
                                    <el-input v-model="item.accountPassword" placeholder="请输入密码"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                </div>
            </div>
        </el-row>
        <span slot="footer" class="dialog-footer">
            <el-button @click="handleClose">取 消</el-button>
            <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </span>
    </el-dialog>
</template>
<script>
import { mapGetters } from 'vuex'
import { selectSupports, addSupports, updateSupports, deleteSupports } from '@/api/task/index.js'
import _ from "lodash";

const resourcesTypeList = [
    { id: 1, name: '运营侧账号' },
    { id: 2, name: '堡垒机账号' },
    { id: 3, name: '运维侧账号' }
]
export default {
    name: 'PersonnelConfigDialog',
    props: {
        value: {
            type: Boolean,
            default: false
        },
        modal: {
            type: Boolean,
            default: true
        },
        data: {
            type: Object,
            default: () =>{}
        },
        topicData: {
            type: Object,
            default: () =>{}
        }
    },
    data() {
        return {
            dialogVisible: false,
            resourcesTypeList,
            personnelConfigList: [],
            rowData: {
                supportsSystemId: '',
                accountName: '',
                accountPassword: ''
            },
            rules: {
                supportsSystemId:  [{ required: true, message: "请选择资源类型", trigger: "chenge" }],
                accountName: [{ required: true, message: "请输入账号", trigger: "blur" }],
                accountPassword: [{ required: true, message: "请输入密码", trigger: "blur" }],
            }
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
        ...mapGetters(["userId", "userName"])
    },
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            this.getSupportsList()
        },
        getSupportsList() {
            // selectSupports({trainingId: this.data?.trainingId || '', userId: this.data?.userId || ''}).then(res => {
            //     if (res.code == 200) {
            //         this.personnelConfigList = res.data || []
            //     } else {
            //         this.$message.warning(res.msg)
            //     }
            // })
            this.personnelConfigList = (this.topicData.topicSystem || []).map(v =>{
                const item = {
                    ..._.cloneDeep(this.rowData),
                    category: this.topicData?.category || '',
                    supportsSystemId: v.systemId || '',
                    ...v
                }
                const selectSystem = (this.data?.systemList || []).find(s => s.supportsSystemId === v.systemId)
                item.id = selectSystem ? selectSystem.id : ''
                item.accountName = selectSystem ? selectSystem.accountName : ''
                item.accountPassword = selectSystem ? selectSystem.accountPassword : ''
                return item
            })
        },
        handleClose() {
            this.$emit('input', false)
        },
        handleDelete(item, index) {
            if (!item.id) return this.personnelConfigList.splice(index, 1)
            deleteSupports({ supportId: item.id }).then(res => {
                if (res.code == 200) {
                    this.$message.success(res.msg)
                    this.getSupportsList()
                } else {
                     this.$message.error(res.msg)
                }
            })
        },
        handleUpdate(item, index) {
            const ruleFormNodes = this.$refs.ruleForm
            let flag = false
            ruleFormNodes && ruleFormNodes[index].validate(val => {
                if (val) flag = val
            })
            if (!flag) return
            const params = {
                userId: this.data?.userId || '',
                trainingId: this.data?.trainingId || '',
                supportsSystemId: item.supportsSystemId,
                accountName: item.accountName,
                accountPassword: item.accountPassword,
                operator: this.userId,
                operatorName: this.userName,
            }
            if (item.id) {
                params.id = item.id
                updateSupports(params).then(res => {
                    if (res.code == 200) {
                        this.$message.success(res.msg)
                        this.getSupportsList()
                    } else {
                        this.$message.error(res.msg)
                    }
                })
            } else {
                addSupports(params).then(res => {
                    if (res.code == 200) {
                        this.$message.success(res.msg)
                        this.getSupportsList()
                    } else {
                        this.$message.error(res.msg)
                    }
                })
            }
        },
        handleAddConfig() {
            const item = _.cloneDeep(this.rowData)
            this.personnelConfigList.push(item)
        },
        handleSubmit() {
            let count = 0
            const ruleFormNodes = this.$refs.ruleForm
            if (!ruleFormNodes) this.$emit('input', false)
            ruleFormNodes.forEach(v => {
                v.validate(val => {
                    if (val) count++
                })
            })
            // 如果校验全部通过
            if (count === ruleFormNodes.length) {
                const params = []
                this.personnelConfigList.forEach(v => {
                    const paramsItem = {
                        id: v.id || '',
                        userId: this.data?.userId || '',
                        trainingId: this.data?.trainingId || '',
                        topicId: v.topicId || '',
                        supportsSystemId: v.supportsSystemId || '',
                        accountName: v.accountName || '',
                        accountPassword: v.accountPassword || '',
                        operator: this.userId || '',
                        operatorName: this.userName || '',
                    }
                    params.push(paramsItem)
                })
                addSupports(params).then(res => {
                    if (res.code == 200) {
                        this.$message.success(res.msg)
                        this.$emit('input', false)
                        this.$emit('on-success', false)
                    } else {
                        this.$message.error(res.msg)
                    }
                })
            }
        },
        setDisabled(op) {
            const select = this.personnelConfigList.find(v => v.supportsSystemId === op.id )
            return !!select 
        },
        setBtnName(item) {
            if (item.id) return '修 改'
            return '确 定'
        }
    }
}
</script>
<style lang="scss" scoped>
::v-deep .el-dialog__body {
    background-color: #ffffff;
    padding: 0;
}
.row-item {
    display: flex;
    min-height: 44px;
    justify-content: flex-start;
    margin-bottom: 16px;
    .label {
       width: 120px;
        text-align: right;
        margin-right: 16px;
    }
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title {
        flex: 1;
    }
}
.main {
    flex-direction: column;
    max-height: 550px;
    overflow: auto;
    padding: 10px;
    .is-empty {
        text-align: center;
        color: #666;
    }
}
.config-list {
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #666;
    padding: 16px 0;
    &:first-child {
        border-top: none;
    }
    .config-btn {
        display: flex;
        flex-direction: column;
        margin-left: 16px;
        .config-btn-item {
            margin-bottom: 16px;
        }
    }
}
</style>