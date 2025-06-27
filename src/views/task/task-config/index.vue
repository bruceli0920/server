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
        border
        @page-change="handlePageChange"
      >
        <!-- formatTime -->
        <template #createTime="{ row }">
          <div>{{ formatTime(row.createTime) }}</div>
        </template>

        <template #auditorTime="{ row }">
          <div>{{ formatTime(row.auditorTime) }}</div>
        </template>
        <template #taskTime="rowInfo">
          <div>{{ setTaskTime(rowInfo) }}</div>
        </template>
        <template #buttonSlot="rowInfo">
          <div class="button-group">
            <el-button
              v-if="dispalyPreApprove(rowInfo) || true"
              size="mini"
              type="text"
              @click="handleRowRelease(rowInfo, 'personnelReview')"
            >人员审核</el-button>
            <el-button
              v-if="dispalyPreConfig(rowInfo) || true"
              size="mini"
              type="text"
              @click="handleRowRelease(rowInfo, 'personnelConfig')"
            >课题配置</el-button>
            <!-- <el-button
              v-if="dispalyTaskUnlock(rowInfo)"
              size="mini"
              type="text"
              @click="handleRowRelease(rowInfo, 'taskUnlocking')"
              >任务解锁</el-button
            > -->
            <el-button
              v-if="dispalyConsole(rowInfo) || true"
              size="mini"
              type="text"
              @click="handleRowRelease(rowInfo, 'console')"
            >控制台</el-button>
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog
      v-if="dialogInfo.dialogVisible"
      :title="dialogInfo.title"
      :fullscreen="dialogInfo.fullscreen"
      :visible.sync="dialogInfo.dialogVisible"
      :width="dialogInfo.dialogWidth"
    >
      <div v-if="dialogInfo.type === 'taskUnlocking'">确认解除任务锁定？</div>
      <template v-else-if="dialogInfo.type === 'personnelReview'">
        <personnel-review />
      </template>
      <template v-else-if="dialogInfo.type === 'personnelConfig'">
        <personnel-config />
      </template>
      <div
        v-if="dialogInfo.type === 'taskUnlocking'"
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 人员审核 -->
    <personnel-review
      v-if="dialogInfo.dispalyPersonnelReview"
      v-model="dialogInfo.dispalyPersonnelReview"
      :title="dialogInfo.title"
      :training-id="dialogInfo.data.id"
    />
    <!-- 人员配置 -->
    <personnel-config
      v-if="dialogInfo.dispalyPersonnelConfig"
      v-model="dialogInfo.dispalyPersonnelConfig"
      :title="dialogInfo.title"
      :training-id="dialogInfo.data.id"
    />
  </div>
</template>

<script>
import personnelReview from '@/views/task/task-config/personnel-review.vue'
import personnelConfig from '@/views/task/task-config/personnel-config.vue'
import { getTaskList, releaseTopic } from '@/api/task/index.js'
import { mapGetters } from 'vuex'
import _ from 'lodash'
import dayjs from 'dayjs'

export default {
  name: 'FortAccount',
  components: {
    personnelReview,
    personnelConfig
  },
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  data() {
    return {
      searchFields: [
        {
          span: 7,
          prop: 'trainingName',
          label: '活动名称',
          minWidth: '220',
          type: 'input',
          config: { filterable: true }
        }
      ],
      searchData: {
        trainingName: ''
      },
      tableFileds: [
        // { prop: "id", label: "ID", columnConfig: {} },
        { prop: 'trainingName', label: '活动名称', align: 'left', columnConfig: { minWidth: '300', headerAlign: 'center' }},
        {
          prop: 'trainingUnitName',
          label: '组织单位',
          columnConfig: { width: '220' }
        },
        { prop: 'statusName', label: '配置进度', columnConfig: {}},
        { prop: 'createName', label: '组织人', columnConfig: {}},
        {
          prop: 'createTime',
          label: '创建时间',
          columnConfig: { width: '220' },
          slotName: 'createTime'
        },
        { prop: 'auditor', label: '审批人', columnConfig: {}},
        {
          prop: 'auditorTime',
          label: '审批时间',
          columnConfig: {},
          slotName: 'auditorTime'
        },
        {
          prop: 'taskTime',
          label: '活动时间',
          slotName: 'taskTime',
          columnConfig: { width: '290' }
        }, // 包括开始结束时间
        {
          prop: '',
          label: '操作',
          slotName: 'buttonSlot',
          columnConfig: { minWidth: '220', fixed: 'right', align: 'center' }
        }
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
        pageSize: 20,
        currentPage: 1
      },
      dialogInfo: {
        dialogVisible: false,
        title: '发布确认',
        dialogType: 'add', // 可选 release offline
        dialogWidth: '50%',
        data: null,
        fullscreen: false,
        dispalyPersonnelReview: false,
        dispalyPersonnelConfig: false
      }
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format('YYYY-MM-DD HH:mm') : ''
      return _time
    },

    setTaskTime(rowInfo) {
      const { row } = rowInfo
      const startTime = row.startTime
        ? dayjs(row.startTime).format('YYYY-MM-DD HH:mm')
        : ''
      const endTime = row.endTime
        ? dayjs(row.endTime).format('YYYY-MM-DD HH:mm')
        : ''
      return `${startTime} 至 ${endTime}`
    },
    // 初始化数据
    initData() {
      this.getTableList()
    },
    // 查询表格数据
    getTableList() {
      const params = {
        flag: '3',
        // status: '2',
        roleId: this.nowRoleId || '',
        trainingUnitCode: this.userOrgId || '',
        pageNum: this.pageInfo.currentPage || 1,
        pageSize: this.pageInfo.pageSize || 10,
        ...this.searchData
      }
      getTaskList(params).then((res) => {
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
    // 操作按钮
    handleRowRelease(rowInfo, type) {
      const { row } = rowInfo
      this.dialogInfo.type = type
      this.dialogInfo.data = _.cloneDeep(row)
      // 人员审核
      if (type === 'personnelReview') {
        return this.$router.push({
          path: '/nomenubackend/rysh',
          query: {
            trainingId: row.id
          }
        })
      }
      // 人员配置
      if (type === 'personnelConfig') {
        return this.$router.push({
          path: '/nomenubackend/rypz',
          query: {
            trainingId: row.id
          }
        })
        return
      }
      // 任务解锁
      if (type === 'taskUnlocking') {
        this.dialogInfo.title = `确认解锁任务？`
        this.dialogInfo.dialogWidth = '30%'
        this.dialogInfo.fullscreen = false
        this.dialogInfo.dialogVisible = true
        return
      }
      // 控制台
      if (type === 'console') {
        return this.$router.push({
          path: '/sxfwdt/wdsx/sxkzt',
          query: {
            id: row.id
          }
        })
      }
    },

    // 确认操作
    handleConfirm() {
      if (this.dialogInfo.type === 'taskUnlocking') {
        return this.unlockTask()
      }
    },
    unlockTask() {
      const params = {
        trainingId: this.dialogInfo.data?.id || '',
        isLock: '2', // 1-锁定 2-解锁
        operatoe: this.userName || '' // 操作人
      }
      this.dialogInfo.dialogVisible = false
      releaseTopic(params).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.getTableList()
        } else {
          this.$message.error(res.msg)
        }
      })
    },

    dispalyPreApprove(rowInfo) {
      const { row } = rowInfo
      return row.status == 4
    },
    dispalyPreConfig(rowInfo) {
      const { row } = rowInfo
      return row.status == 4
    },
    dispalyTaskUnlock(rowInfo) {
      const { row } = rowInfo
      return row.status == 4
    },
    dispalyConsole(rowInfo) {
      const { row } = rowInfo
      return row.status == 5 || row.status == 6
    }
  }
}
</script>
<style lang="scss" scoped>
.task-config {
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    justify-content: space-between;
    .form-content {
      flex: 1;
    }
    ::v-deep .el-form-item {
      margin-bottom: 8px;
    }
  }
  .table-info {
    flex: 1;
    overflow: hidden;
    .button-group {
      .el-table .el-button {
        padding: 0 8px !important;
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
.button-group {
  display: flex;
  justify-content: flex-start;
  ::v-deep .el-button {
    padding: 0 8px;
  }
}
::v-deep .el-table .el-table__cell {
  padding: 0;
}
::v-deep .el-table__body tr {
  height: 36px;
}
::v-deep .el-table__body td {
  height: 36px;
}
::v-deep .el-table--border .el-table__cell {
    border-bottom: 1px solid #EBEEF5;
}
::v-deep .el-table th.el-table__cell.is-leaf {
    border-right: 1px solid #EBEEF5;
}
</style>
