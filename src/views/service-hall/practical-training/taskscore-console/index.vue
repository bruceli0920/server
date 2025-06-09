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
          {{ formatTimee(row.startTime) || "-" }}
        </template>

        <template #endTime="{ row }">
          {{ formatTimee(row.endTime) || "-" }}
        </template>
        <template #buttonSlot="{ row }">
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
import { tableFileds } from './data.js'
import { Message } from 'element-ui'
import { mapGetters } from 'vuex'
import { formatTimee } from '@/utils/index'

import {
  getScoringtables,
  getOperateConsoleList,
  getOperateConsoleDetail
} from '@/api/console/scores.js'

export default {
  name: '',
  components: {},
  data() {
    return {
      formatTimee,
      loading: false,
      tableFileds: tableFileds,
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
      },
      creatVisible: false,
      popType: '',
      submitLoading: false,
      curRow: {}
    }
  },
  computed: {
    ...mapGetters([
      'userOrgName',
      'userName',
      'nowRoleId',
      'userOrgId',
      'userId'
    ])
  },
  mounted() {
    this.initData()
  },
  methods: {
    initData() {
      this.getTableList()
    },
    getTableList() {
      this.loading = true
      // this.loading = false;
      // return;
      const { currentPage, pageSize } = this.pageInfo
      getScoringtables({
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
        .catch((err) => {
          this.loading = false
        })
    },
    handlePageChange() {
      this.getTableList()
    },
    goNext(row) {
      this.$router.push({
        path: '/sxfwdt/wdsx/sxpft',
        query: {
          topicIds:
            row.topicIds?.length >= 1
              ? row.topicIds.join(',')
              : row.topicIds?.[0],
          trainingId: row.id
        }
      })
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
  .search-form {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 16px;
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
