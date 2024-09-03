<template>
    <div class="task-config">
       <div class="search-form">
            <ex-form
                ref="systemForm"
                class="form-content"
                :fields="searchFields"
                form-type="search"
                :model="searchData"
                label-suffix="："
                label-width="100px"
                @on-reset="handleFormReset"
                @on-search="handleFormSearch"
            />
        </div>
        <div class="table-info">
            <ex-table
                :dispaly-row-number="true"
                :column-config="columnConfig"
                :table-fileds="tableFileds"
                :data="tableData"
                :total="total"
                :page-config="pageConfig"
                :page-info.sync="pageInfo"
                height="calc(100% - 40px)"
                @page-change="handlePageChange"
            >
                <template #taskTime="rowInfo">
                    <div> {{ setTaskTime(rowInfo) }}</div>
                </template>
                <template #buttonSlot="rowInfo">
                    <div class="button-group">
                        <el-button v-if="dispalyPreApprove(rowInfo)" size="mini" type="text" @click="handleRowRelease(rowInfo)">人员审核</el-button>
                        <el-button v-if="dispalyPreConfig(rowInfo)" size="mini" type="text" @click="handleRowRelease(rowInfo)">人员配置</el-button>
                        <el-button v-if="dispalyTaskUnlock(rowInfo)" size="mini" type="text" @click="handleRowRelease(rowInfo)">任务解锁</el-button>
                        <el-button v-if="dispalyConsole(rowInfo)" size="mini" type="text" @click="handleRowRelease(rowInfo)">控制台</el-button>
                    </div>
                </template>
            </ex-table>
        </div>
        <el-dialog v-if="dialogInfo.dialogVisible" :title="dialogInfo.title" :visible.sync="dialogInfo.dialogVisible" :width="dialogInfo.dialogWidth">
            <div v-if="dialogInfo.type === 'release'">确认锁定课题？</div>
            <div v-else>确认解锁课题？</div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleConfirm">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { getTaskList, releaseTopic } from '@/api/task/index.js'
import { mapGetters } from 'vuex'
import _ from 'lodash'

export default {
  name: 'FortAccount',
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId']),
  },
  data() {
    return {
      searchFields: [
        { span: 7, prop: 'trainingName', label: '活动名称', minWidth: '220', type: 'input',config: { filterable: true }},
      ],
      searchData: {
        trainingName: ''
      },
      tableFileds: [
        // { prop: 'id', label: 'ID', columnConfig: {} },
        { prop: 'trainingName', label: '活动名称', columnConfig: {} },
        { prop: 'trainingUnitName', label: '组织单位', columnConfig: { width: '220' }},
        { prop: 'createName', label: '组织人', columnConfig: {} },
        { prop: 'createTime', label: '创建时间', columnConfig: { width: '220' }},
        { prop: 'auditor', label: '审批人', columnConfig: {}},
        { prop: 'auditorTime', label: '审批时间', columnConfig: {}},
        { prop: 'taskTime', label: '活动时间', slotName: 'taskTime', columnConfig: { width: '360' }}, // 包括开始结束时间
        { prop: 'configProcess', label: '配置进度', columnConfig: {}},
        { prop: "", label: "操作", slotName: "buttonSlot", columnConfig: { width: '180', fixed: 'right' } },
      ],
      columnConfig: {
        minWidth: '180'
      },
      tableData: [],
      total: 0,
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 30,
        currentPage: 1
      },
      dialogInfo: {
        dialogVisible: false,
        title: '发布确认',
        dialogType: 'add', // 可选 release offline
        dialogWidth: '50%',
        data: null
      },
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    // 初始化数据
    initData() {
      this.getTableList()
    },
    // 查询表格数据
    getTableList() {
      const params = {
        flag: '2',
        status: '2',
        roleId: this.nowRoleId || '',
        trainingUnitCode: this.userOrgId || '',
        pageNum: this.pageInfo.currentPage || 1,
        pageSize: this.pageInfo.pageSize || 10,
        ...this.searchData
      }
      getTaskList(params).then(res=>{
        this.tableData = res.data?.list || []
        this.total = res.data?.total || 0
      })
    },
    // 分页数据变化
    handlePageChange() {
      this.getTableList()
    },
    // 重置操作
    handleFormReset() {
      this.getTableList()
    },
    // 查询操作
    handleFormSearch() {
      this.getTableList()
    },
    // 发布课题
    handleRowRelease(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = `确认${ row?.isLock === '1' ? '解锁' : '锁定' }`
      this.dialogInfo.type = 'reseale'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogVisible = true
    },

    // 确认操作
    handleConfirm() {
        
    },
    setTaskTime(rowInfo) {
        const { row } = rowInfo
        return `${row.startTime}-${row.endTime}`
    },
    dispalyPreApprove(rowInfo) {
        const { row } = rowInfo
        return true
    },
    dispalyPreConfig(rowInfo) {
        const { row } = rowInfo
        return true
    },
    dispalyTaskUnlock(rowInfo) {
        const { row } = rowInfo
        return false
    },
    dispalyConsole(rowInfo) {
        const { row } = rowInfo
        return false
    },
  }
}
</script>
<style lang="scss" scoped>
.task-config {
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    height: 100%;
    .search-form {
      display: flex;
      justify-content: space-between;
      margin-top: 16px;
      .form-content {
        flex: 1;
      }
    }
    .table-info {
      flex: 1;
      .button-group {
        .el-table .el-button {
          padding: 0 16px !important;
        }
      }
    }
}
::v-deep .el-table th.el-table__cell {
  background-color: rgba(231, 240, 238, 0.3);
}
::v-deep .el-select {
  width: 100%;
}
</style>