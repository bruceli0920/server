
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
        :display-paping="true"
        border
        @page-change="handlePageChange"
      >
        <template #startTime="{ row }">
          <div>
            {{ formatTime(row.startTime) }}
          </div>
        </template>
        <template #endTime="{ row }">
          <div>
            {{ formatTime(row.endTime) }}
          </div>
        </template>
        <template #finalStatusSlot="{ row }">
          <div>
            {{ row.finalStatus === 1 ? '已正常结束' : '提前终止' }}
          </div>
        </template>
        <!-- 实训人员才能进入操作 -->
        <template v-if="isOtherRole" #buttonSlot="{ row }">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="goNext(row)"
            >进入</el-button>
          </div>
        </template>
      </ex-table>
    </div>
  </div>
</template>

<script>
import { tableFileds, tableFileds2 } from './data.js'
import { Message } from 'element-ui'
import { mapGetters } from 'vuex'
import dayjs from 'dayjs'

import { getLookBackList } from '@/api/console/lookback'

export default {
  name: '',
  components: {},
  data() {
    return {
      // searchFields,
      // searchParams: {
      //   status: "",
      // },
      loading: false,
      // tableFileds: tableFileds:tableFileds2,
      tableData: [],
      columnConfig: {
        minWidth: '180'
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      total: 0,
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      }
    }
  },
  computed: {
    ...mapGetters([
      'userOrgName',
      'userName',
      'nowRoleId',
      'userOrgId',
      'userId',
      'roleGrade'
    ]),
    isOtherRole() {
      if (Number(this.nowRoleId) === 18) {
        return true
      }
      return false
    },
    tableFileds() {
      // 旧逻辑区分个人和管理员
      // if ([1, 2, '1', '2'].includes(this.roleGrade)) return tableFileds
      // if ([4, '4'].includes(this.roleGrade)) return tableFileds2
      // 新逻辑 只有角色id为18（实训人员），其他的都是管理员
      if (Number(this.nowRoleId) === 18) return tableFileds2
      return tableFileds
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format('YYYY-MM-DD HH:mm') : '-'
      return _time
    },

    initData() {
      this.getTableList()
    },
    getTableList() {
      this.loading = true
      const { currentPage, pageSize } = this.pageInfo
      getLookBackList({
        userId: this.userId,
        roleId: this.nowRoleId,
        pageSize,
        pageNum: currentPage
      })
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            this.tableData = data?.list || []
            this.total = data.total
          } else {
            Message.warning(msg)
          }
        })
        .finally(() => {
          this.loading = false
        })
    },
    handlePageChange() {
      this.getTableList()
    },
    goNext(row) {
      if ([1, 2, '1', '2'].includes(this.roleGrade)) {
        this.$router.push({
          path: '/nomenubackend/sxrwxq',
          query: {
            trainingId: row.trainingId || row.id
          }
        })
      } else if ([4, '4'].includes(this.roleGrade)) {
        this.$router.push({
          path: '/sxrwjl/sxrwjlPersonDeatils',
          query: {
            userId: this.userId,
            topicId: row.id,
            trainingId: row.trainingId
          }
        })
      }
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
  ::v-deep .el-table {
    max-height: unset !important;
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
}
</style>
