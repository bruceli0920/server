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
    <!-- :display-paping="true" -->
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
        @page-change="handlePageChange"
      >
        <template #startTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.startTime) }}
          </div>
        </template>
        <template #endTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.endTime) }}
          </div>
        </template>
        <template #buttonSlot="{ row }">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="goNext(row)"
            >进入</el-button>

            <!-- <el-button
              size="mini"
              type="text"
              @click="openEndPOP(row)"
            >结束</el-button> -->
          </div>
        </template>
      </ex-table>
    </div>
    <!-- <el-dialog
      title="结束实训任务"
      :visible="visiable"
      width="50%"
      :before-close="handleClose"
      custom-class="creatPop"
    >
      <div class="title">{{ tipMsg }}</div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="visiable = false">取消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          @click="handleEndTask"
          >确定</el-button
        >
      </span>
    </el-dialog> -->
  </div>
</template>

<script>
import { tableFileds } from './data.js'
import { Message } from 'element-ui'
import { mapGetters } from 'vuex'
import { setTaskTime, formatTimee } from '@/utils/index'

import { getDispatchTrainingList } from '@/api/dispatchPlatform.js'

export default {
  name: '',
  components: {},
  data() {
    return {
      setTaskTime,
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
      total: 100,
      pageInfo: {
        pageSize: 10,
        currentPage: 1
      }

      // visiable: false,
      // curRow: {},
      // submitLoading: false,
      // tipMsg: "",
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

      const params = {
        // roleId: this.nowRoleId,
        // trainingUnitCode: "" + this.userOrgId,
        pageNum: currentPage,
        pageSize
        // status: "5",
        // flag: 3,
        // name: "",
      }
      getDispatchTrainingList(params)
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
        .catch(() => {
          this.loading = false
        })
    },
    handlePageChange() {
      this.getTableList()
    },
    goNext(row) {
      // this.$router.push({
      //   path: "/dispatchPlatform",
      //   query: {
      //     trainingId: row.id,
      //   },
      // });
      window.open(`/dispatchPlatform?trainingId=${row.id}`, '_blank')
    }
    // openEndPOP(row) {
    //   this.curRow = row
    //   // 判断是否结束 allTopicEndType 1-"已全部结束" 2-"未全部结束"
    //   this.tipMsg = row.allTopicEndType == 1 ? '确认结束当前任务？' : '当前还有课题未结束，确认结束当前任务？'
    //   this.visiable = true
    // },
    // handleEndTask() {
    //   this.submitLoading = true;
    //   api
    //     .restrictTraining(this.curRow.id)
    //     .then((res) => {
    //       const { msg, code } = res || {};
    //       this.submitLoading = false;
    //       if (code === 200) {
    //         Message.success(msg || "已结束活动");
    //         this.getTableList();
    //       } else {
    //         Message.warning(msg);
    //       }
    //     })
    //     .catch(() => {
    //       this.submitLoading = false;
    //     });
    //   this.visiable = false;
    // },

    // handleClose() {
    //   this.visiable = false;
    // },
  }
}
</script>
<style lang="scss" scoped>
.roles-management {
  padding: 8px 20px 16px 20px;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: scroll !important;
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

  .title {
    font-size: 16px;
    font-weight: 600;
  }
}
::v-deep .el-table {
  max-height: unset !important;
}
</style>
