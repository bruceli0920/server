<template>
  <div class="roles-management">
    <div class="search-form">
      <!-- <ex-form
        form-type="search"
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        :model="searchParams"
        label-suffix="："
        label-width="100px"
      >
      </ex-form> -->
    </div>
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
        pageSize: 10,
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
  padding: 8px 20px 16px 20px;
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
}
</style>
