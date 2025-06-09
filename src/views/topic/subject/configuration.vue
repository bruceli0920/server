<template>
  <div class="configuration-announcement">
    <div class="table-info">
      <ex-table
        row-type=" "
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
        <template #buttonSlot="data">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="handleConfig(data.row)"
            >课题配置</el-button>
          </div>
        </template>

        <template #auditorTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.auditorTime) }}
          </div>
        </template>
        <template #createTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.createTime) }}
          </div>
        </template>
        <template #taskTime="rowInfo">
          <div>{{ setTaskTime(rowInfo) }}</div>
        </template>
        <template #isLock="rowInfo">
          <div>{{ setLockName(rowInfo.row) }}</div>
        </template>
      </ex-table>
    </div>
  </div>
</template>

<script>
import api from '@/api/topic'
import AddSubject from './dialog/addClassify.vue'
import ConfigInfo from './configInfo.vue'
import { getTaskList } from '@/api/task/index.js'
import { mapGetters } from 'vuex'

import { setTaskTime, formatTimee } from '@/utils/index'

export default {
  name: 'Subject',
  components: {
    AddSubject,
    ConfigInfo
  },
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  data() {
    return {
      formatTimee: formatTimee,
      setTaskTime,
      tableFileds: [
        { prop: 'trainingName', label: '活动名称',
          align: 'left',
          columnConfig: {
            minWidth: '300',
            headerAlign: 'center'
          }
        },
        {
          prop: 'statusName',
          label: '审批状态',
          columnConfig: { width: '120' }
          // slotName: "approveStatus",
        },
        {
          prop: 'trainingUnitName',
          label: '组织单位',
          columnConfig: { width: '170' }
        },
        {
          prop: 'createName',
          label: '组织者',
          columnConfig: { width: '170' }
        },
        {
          prop: 'createTime',
          label: '创建时间',
          columnConfig: { width: '170' },
          slotName: 'createTime'
        },
        {
          prop: 'auditor',
          label: '审批人',
          columnConfig: { width: '170' }
        },
        {
          prop: 'approveUnitName',
          label: '审批单位',
          columnConfig: { width: '170' }
        },
        {
          prop: 'auditorTime',
          label: '审批时间',
          columnConfig: { width: '170' },
          slotName: 'auditorTime'
        },
        {
          prop: 'taskTime',
          label: '活动时间',
          slotName: 'taskTime',
          columnConfig: { width: '290' }
        },
        // {
        //   prop: "isLock",
        //   label: "是否锁定",
        //   type: "Number",
        //   isFlag: true,
        //   columnConfig: {},
        //   slotName: "isLock",
        // },
        {
          prop: '',
          label: '操作',
          slotName: 'buttonSlot',
          columnConfig: { fixed: 'right' }
        }
      ],
      tableData: [],
      total: null,
      columnConfig: {
        minWidth: '100'
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      }
    }
  },

  mounted() {
    this.initData()
  },

  methods: {
    initData() {
      this.getTableList()
    },
    getTableList() {
      const params = {
        flag: '4', // 我的实训任务页面标识 固定值
        status: '2',
        roleId: this.nowRoleId || '',
        trainingUnitCode: this.userOrgId || '',

        pageNum: this.pageInfo.currentPage || 1,
        pageSize: this.pageInfo.pageSize || 10
      }
      getTaskList(params).then((res) => {
        this.tableData = res.data?.list || []
        this.total = res.data?.total || 0
      })
    },

    handlePageChange() {
      this.getTableList()
    },
    handleConfig(row) {
      //   this.$router.push({ path: "/configInfo" });
      // localStorage.setItem("task_config_detail", JSON.stringify(row));
      this.$router.push({
        path: '/nomenubackend/configInfo',
        query: {
          id: row.id || ''
        }
      })
    },
    setLockName(row) {
      if (row.isLock === 1) return '锁定'
      if (row.isLock === 2) return '未锁定'
      return '--'
    }
  }
}
</script>

<style lang="scss" scoped>
.configuration-announcement {
  height: 100%;
  padding: 8px;
  display: flex;
  flex-direction: column;
  .table-info {
    flex: 1;
    overflow: hidden;
    .button-group {
      ::v-deep.el-button {
        padding: 0 10px !important;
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
