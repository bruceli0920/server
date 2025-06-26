<template>
  <div class="roles-management">
    <div class="table-info">
      <ex-table
        v-loading="loading"
        :dispaly-row-number="true"
        :page-config="pageConfig"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        border
        @page-change="handlePageChange"
      >
        <!--{{curRow.startTime}} - {{curRow.endTime}}  -->

        <template #statusSlot="{ row }">
          <div>{{ statusObj[row.status] }}</div>
        </template>
        <template #createTime="{ row }">
          <div>
            {{ formatTime(row.createTime) }}
          </div>
        </template>
        <template #updateTime="{ row }">
          <div>
            {{ formatTime(row.updateTime) }}
          </div>
        </template>
        <template #auditTimeSlot="{ row }">
          <div>
            {{ setTaskTime(row) }}
          </div>
        </template>

        <template #buttonSlot="{ row }">
          <div class="button-group">
            <template v-if="row.status == 2 || row.status == 3">
              <el-button
                size="mini"
                type="text"
                @click="handleCheckorAudit(row, 'CHECK')"
              >查看</el-button>
              <el-button
                size="mini"
                type="text"
                @click="openEndPOP(row)"
              >结束</el-button>
            </template>
            <el-button
              v-if="row.status == 1"
              size="mini"
              type="text"
              @click="handleCheckorAudit(row, 'AUDIT')"
            >审批
            </el-button>
          </div>
        </template>
      </ex-table>
    </div>
  </div>
</template>

<script>
// import Creatrole from './components/CreatRole'
import { tableFileds, statusObj } from './data.js'
import { Message } from 'element-ui'
import dayjs from 'dayjs'
import { getActivitiesList } from '@/api/activityAudit.js'
import { mapGetters } from 'vuex'
import api from '@/api/console/index.js'

export default {
  name: '',
  // components: { Creatrole },
  data() {
    return {
      loading: false,
      tableFileds: tableFileds,
      statusObj,
      columnConfig: {
        minWidth: '180'
      },
      total: 0,
      tableData: [],
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      },
      curRow: {}
    }
  },
  mounted() {
    this.initData()
  },
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  methods: {
    initData() {
      this.getTableList()
    },
    formatTime(time) {
      const _time = time ? dayjs(time).format('YYYY-MM-DD HH:mm') : ''
      return _time
    },
    setTaskTime(row) {
      // const { row } = rowInfo;
      const startTime = row.startTime
        ? dayjs(row.startTime).format('YYYY-MM-DD HH:mm')
        : ''
      const endTime = row.endTime
        ? dayjs(row.endTime).format('YYYY-MM-DD HH:mm')
        : ''
      return `${startTime} 至 ${endTime}`
    },
    getTableList() {
      this.loading = true
      const { currentPage, pageSize } = this.pageInfo
      this.loading = false
      this.tableData = [
        // { id: 1, status: 1 },
        // { id: 2, status: 2 },
        // { id: 2, status: 3 }
      ]
      // return;

      getActivitiesList({
        roleId: this.nowRoleId,
        trainingUnitCode: '' + this.userOrgId || '' + 1001,
        pageNum: currentPage,
        pageSize,
        flag: '2'
      })
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            this.total = data.total
            this.tableData = data.list
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          this.loading = false
        })
    },
    handlePageChange() {
      this.getTableList()
    },

    handleCheckorAudit(row, type) {
      this.curRow = row
      this.$router.push({
        path: '/nomenubackend/rwsp',
        query: {
          type: type,
          id: row?.id
        }
      })
    },
    openEndPOP(row) {
      this.$open(
        '终止确认',
        '是否确认结束当前活动？',
        () => {
          api
            .restrictTraining(row.id)
            .then((res) => {
              const { msg, code } = res || {}
              this.submitLoading = false
              if (code === 200) {
                Message.success(msg || '已结束活动')
                this.getTableList()
              } else {
                Message.warning(msg)
              }
            })
        }
      )
    }
  }
}
</script>
<style lang="scss" scoped>
.roles-management {
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .table-info {
    flex: 1;
    .button-group {
      .el-table .el-button {
        padding: 0 16px !important;
      }
    }
  }

  .delPop {
    .htitle {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 22px;
    }
    .tip {
      color: red;
    }
  }
  ::v-deep .el-table {
    max-height: unset !important;
  }
}

::v-deep .el-dialog__body {
  padding: 36px 22px 48px;
  padding-left: 36px;
}
::v-deep .el-dialog__header {
  // display: none;
  border: none;
}

::v-deep .el-dialog__footer {
  padding-bottom: 36px !important;
}

::v-deep .el-table__header-wrapper {
  max-height: 600px;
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
