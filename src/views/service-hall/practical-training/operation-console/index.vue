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
        <template #trainingStartTime="{ row }">
          {{ formatTimee(row.trainingStartTime) || "-" }}
        </template>

        <template #trainingEndTime="{ row }">
          {{ formatTimee(row.trainingEndTime) || "-" }}
        </template>

        <template #buttonSlot="{ row }">
          <div class="button-group">
            <el-button
              v-if="row.answerSwitch == 1"
              :disabled="row.status === 3"
              size="mini"
              type="text"
              @click="goNext(row)"
            >进入考试</el-button>
            <!-- 进入考试 -->

            <el-button
              v-if="row.answerSwitch == 2"
              size="mini"
              type="text"
              @click="goTrain(row)"
            >进入培训</el-button>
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
  getOperateConsoleList,
  getOperateConsoleDetail,
  getTestStatus
} from '@/api/console/operation.js'

export default {
  name: '',
  components: {},
  data() {
    return {
      // searchFields,
      // searchParams: {
      //   status: "",
      // },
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
      getOperateConsoleList({
        userId: this.userId,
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
    async goNext(row) {
      const res = await getTestStatus({ userId: this.userId, topicId: row.id })
      if (res.data) {
        this.$router.push({
          path: '/nomenubackend/sct',
          query: {
            topicId: row.id,
            trainingId: row.trainingId,
            topicTitle: row.name
          }
        })
      } else {
        this.$open('提示', '当前试卷已提交', () => {})
      }
    },

    goTrain(row) {
      this.$router.push({
        path: '/nomenubackend/traindetail',
        query: {
          topicId: row.id,
          trainingId: row.trainingId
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
