<template>
    <el-dialog title="人员配置" width="50%" :visible.sync="dialogVisible" @close="handleClose">
        <el-row class="row-item">
            <div class="label">课题名称：</div>{{ data.name }}
        </el-row>
        <el-row class="row-item">
            <div class="label">人员列表：</div>
            <div class="content">
                <el-checkbox :indeterminate="indeterminate" v-model="checkAll" @change="changeCheckAll">全选</el-checkbox>    <span><span class="num">{{checkList.length}}</span>/{{personnelList.length}}</span>
                <el-checkbox-group v-model="checkList" @change="handleItemChange">
                    <!-- :disabled="item.accountStatus ==0 || item.accountStatus ==1 || item.accountStatus ==2" -->
                    <el-checkbox v-for="item in personnelList" :key="item.id" :label="item.userId">{{ setShowName(item) }}</el-checkbox>
                </el-checkbox-group>
            </div>
        </el-row>
        <el-row class="row-item">
            <div class="label">确认添加人员：</div>
            <div class="content content-select">
                <el-checkbox-group v-model="checkList">
                    <el-checkbox v-for="item in selectPersonnelList" :key="item.id" :label="item.userId" disabled>{{ setShowName(item) }}</el-checkbox>
                </el-checkbox-group>
            </div>
        </el-row>
       <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
        </span>
    </el-dialog>
</template>
<script>
import { traineesStaffing } from '@/api/task/index.js'
import { mapGetters } from 'vuex'
export default {
    name: 'PersonnelConfigDialog',
    props: {
        value: {
            type: Boolean,
            default: false
        },
        data: {
            type: Object,
            default: () =>{}
        },
        basicData: {
            type: Object,
            default: () =>{}
        }
    },
    data() {
        return {
            dialogVisible: false,
            personnelList: [],
            checkAll: false,
            indeterminate: false,
            checkList: []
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
        ...mapGetters(["userName"]),
        selectPersonnelList() {
            return this.personnelList.filter(v => {
               return this.checkList.indexOf(v.userId) !== -1
            })
        }
    },
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            // 状态为0 -审核通过的 0- isJudge 不是评委
            this.personnelList = (this.basicData?.userList || []).filter(v => v.userStatus == 0 && !v.isJudge).sort((a, b) => a.ticket - b.ticket);
            this.checkList = (this.data?.tbTraineesDtos || []).map(v => v.userId);
        },
        handleClose() {
            this.$emit('input', false)
        },
        handleSubmit() {
            if (!this.checkList.length) return this.$message.warning('请选择人员')
            const params = {
                traineesList: this.checkList.join(','), // id ,号拼接
                trainingId: this.basicData?.id || '', // 活动id
                auditor: this.userName, // 当前登录人
                topicId: this.data?.id || '', // 课题Id
                systemList: (this.data?.topicSystem || []).map(v => v.systemId).join(',')
            }
            traineesStaffing(params).then(res => {
                if (res.code == 200) {
                    this.$message.success(res.msg)
                    this.$emit('input', false)
                    this.$emit('on-submit', this.data)
                } else {
                    this.$message.error(res.msg)
                }
            })
        },
        changeCheckAll(val) {
            this.checkList = val ? this.personnelList.map(v=> v.userId) : []
            this.indeterminate = false
        },
        handleItemChange(value) {
            this.indeterminate = value.length >0 && value.length < this.personnelList.length
            this.checkAll = value.length === this.personnelList.length
        },
        setShowName(item) {
            return `${item.userName || '--'}/${item.userUnit || '--'}`
        }
    }
}
</script>
<style lang="scss" scoped>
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
    .content {
        border: 1px solid rgb(228, 228, 228);
        flex: 1;
        padding: 16px;
        min-height: 100px;
        max-height: 200px;
        overflow: auto;
        ::v-deep .el-checkbox {
            margin-bottom: 16px;
        }
        .num{
            color: #09b28e;
        }
    }
    .content-select {
        ::v-deep .el-checkbox__input {
            display: none;
        }
        ::v-deep .el-checkbox__input.is-disabled + span.el-checkbox__label {
            color: #666666;
            cursor: default;
        }
    }
}
</style>