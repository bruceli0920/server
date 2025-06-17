<!-- 检修类型维护 -->
<template>
  <div class="operantions-announcement">
    <div class="search-form">
      <el-button
        size="mini"
        type="primary"
        @click="handleAdd"
      >新增任务</el-button>
    </div>
    <div class="table-info">
      <ex-table
        row-type=" "
        :dispaly-row-number="false"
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
        <template #createTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.createTime) }}
          </div>
        </template>
        <template #endTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.endTime) }}
          </div>
        </template>
        <template #buttonSlot="data">
          <div class="button-group">
            <!-- <el-button
              size="mini"
              type="text"
              @click="handleEdit(data.row, false)"
              >查看</el-button
            > -->
            <el-button
              size="mini"
              type="text"
              @click="handleEdit(data.row, true)"
            >编辑</el-button>
            <el-button
              size="mini"
              type="text "
              @click="handleDelete(data.row)"
            >删除</el-button>
            <el-button
              size="mini"
              type="text "
              @click="handleProgress(data.row)"
            >进展</el-button>
            <el-button
              size="mini"
              type="text "
              @click="handlequestion(data.row)"
            >问题</el-button>
            <el-button
              v-if="data.row.status==='已结束'"
              size="mini"
              type="text "
              @click="handlequestion(data.row)"
            >下载</el-button>
          </div>
        </template>
      </ex-table>
    </div>

    <!-- 创建弹框 -->
    <template v-if="dialogVisible">
      <add-type
        :dialog-visible="dialogVisible"
        :detail-data="detailData"
        :title-data="titleData"
        @closeDialog="closeDialog"
      />
    </template>
  </div>
</template>

<script>
import api from '@/api/topic'
import AddTask from './dialog/addTask.vue'
import dayjs from 'dayjs'
export default {
  name: 'Addtype',
  components: {
    AddTask
  },
  data() {
    return {
      tableFileds: [
        // { prop: "id", label: "ID", type: "input", columnConfig: {} },
        { prop: 'name', label: '检修名称', type: 'input', columnConfig: { width: '200' }},
        { prop: 'describes', label: '描述', type: 'input', columnConfig: {}},
        { prop: 'type', label: '检修类型', type: 'input', columnConfig: { width: '120' }},
        { prop: 'status', label: '检修状态', type: 'input', columnConfig: { width: '110' }},
        {
          prop: 'createName',
          label: '检修人',
          type: 'input',
          columnConfig: {
            width: '120'
          }
        },
        {
          prop: 'createTime',
          label: '创建时间',
          slotName: 'createTime',
          type: 'input',
          columnConfig: {
            width: '160'
          }
        },
        {
          prop: 'endTime',
          label: '结束时间',
          slotName: 'endTime',
          type: 'input',
          columnConfig: {
            width: '160'
          }
        },
        { prop: '', label: '操作', slotName: 'buttonSlot', columnConfig: { width: 300 }}
      ],
      tableData: [
        {
          createName: 'admin',
          createTime: '2024-08-29 10:51:52',
          endTime: '2024-09-29 10:51:52',
          describes: '对单台ECS服务器的故障检修',
          id: 6,
          name: '12月5号ECS检修',
          updateName: null,
          updateTime: null,
          type: '组件升级',
          status: '检修中'
        },
        {
          createName: 'admin',
          createTime: '2024-08-29 10:51:52',
          describes: '对slb组件云平台升级',
          endTime: '2024-09-29 10:51:52',
          id: 6,
          name: '12月4号SLB升级',
          updateName: null,
          updateTime: null,
          type: '组件升级',
          status: '已结束'
        }
      ],
      total: null,
      columnConfig: {
        minWidth: '180'
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      },
      detailData: null, // 详情信息
      titleData: 0, // 弹窗标题
      dialogVisible: false,
      isListed: 1 // 1已上线 0 下线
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
    async getTableList() {
      const params = {
        pageSize: this.pageInfo.pageSize,
        pageNum: this.pageInfo.currentPage
      }
      const { code, msg, data } = await api.pageTopicType(params)
      if (code === 200) {
        this.total = data.total
        // this.tableData = data.list;
      }
    },
    handlePageChange() {
      this.getTableList()
    },
    closeDialog() {
      this.dialogVisible = !this.dialogVisible
      this.getTableList()
    },
    handleAdd() {
      this.titleData = 0
      this.detailData = null
      this.dialogVisible = !this.dialogVisible
    },
    handleEdit(row, flag) {
      if (flag) {
        this.titleData = 1
      } else {
        this.titleData = 2
      }
      this.detailData = row
      this.dialogVisible = !this.dialogVisible
    },
    handleDelete(row) {
      this.$open('删除确认', '是否确认删除当前检修任务', async() => {
        const { msg, code } = await api.deleteTopic({ id: row.id })
        if (code === 200) {
          this.$message.success(msg)
          this.getTableList()
        } else {
          this.$message.error(msg)
        }
      })
    },
    handlequestion(row) {
      return this.$router.push({
        path: '/nomenubackend/maintenanceQuestion',
        query: {
          trainingId: row.id
        }
      })
    },
    handleProgress(row) {
      return this.$router.push({
        path: '/nomenubackend/maintenanceProgress',
        query: {
          trainingId: row.id
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.operantions-announcement {
  height: 100%;
  padding: 8px;
  display: flex;
  flex-direction: column;
  .search-form {
    text-align: right;
    margin-bottom: 8px;
    .form-content {
      flex: 1;
      overflow: hidden;
    }
  }
  .table-info {
    flex: 1;
    .button-group {
      text-align: left;
      ::v-deep.el-button {
        padding: 0 10px !important;
      }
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
}
</style>
