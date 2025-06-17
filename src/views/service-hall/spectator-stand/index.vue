<template>
  <div class="spectator-stand">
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
              @click="goSpectatorStand(row)"
            >观赛大屏</el-button>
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
import { setTaskTime, formatTimee } from '@/utils/index'
import api from '@/api/console/index.js'

import { getActivitiesList } from '@/api/activityAudit.js'
import {
  queryPracticeStatus
} from '@/api/console/operation.js'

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
      total: 0,
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      },

      visiable: false,
      curRow: {},
      submitLoading: false,
      tipMsg: ''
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
        roleId: this.nowRoleId,
        trainingUnitCode: '' + this.userOrgId,
        pageNum: currentPage,
        pageSize,
        status: '5',
        flag: 3,
        name: ''
      }
      getActivitiesList(params)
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
    // 进入观赛大屏
    async goSpectatorStand(row) {
      const params = {
        trainingId: row.id
      }
      const res = await queryPracticeStatus(params)
      if (res.code === 200) {
        window.open(`/sxgst?trainingId=${row.id}`, '_blank')
      } else {
        Message.warning(res.msg)
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.spectator-stand {
  padding: 8px 20px 16px 20px;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: scroll !important;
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
