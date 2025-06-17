<!-- 检修类型维护 -->
<template>
  <div class="operantions-announcement">
    <div class="search-form">
      <el-button
        size="mini"
        type="primary"
        @click="handleAdd"
      >新增分类</el-button>
    </div>
    <div class="table-info">
      <ex-table
        row-type=""
        :dispaly-row-number="false"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
      >
        <template #createTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.createTime) }}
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
import api from '@/api/maintenance'
import AddType from './dialog/addType.vue'
import dayjs from 'dayjs'
export default {
  name: 'Addtype',
  components: {
    AddType
  },
  data() {
    return {
      tableFileds: [
        // { prop: "id", label: "ID", type: "input", columnConfig: {} },
        { prop: 'typeName', label: '检修类型', type: 'input', columnConfig: {}},
        { prop: 'typeDesc', label: '简介', type: 'input', columnConfig: {}},
        // { prop: 'duration', label: '时长', type: 'input', columnConfig: {}},
        {
          prop: 'createUser',
          label: '创建人',
          type: 'input',
          columnConfig: {}
        },
        {
          prop: 'createTime',
          label: '创建时间',
          slotName: 'createTime',
          type: 'input',
          columnConfig: {}
        },
        { prop: '', label: '操作', slotName: 'buttonSlot', columnConfig: {}}
      ],
      tableData: [
        // {
        //   createName: 'admin',
        //   createTime: '2024-08-29 10:51:52',
        //   describes: '单台ECS服务器的故障检修',
        //   id: 6,
        //   name: 'ECS组件检修',
        //   updateName: null,
        //   updateTime: null
        // },
        // {
        //   createName: 'admin',
        //   createTime: '2024-08-29 10:51:52',
        //   describes: 'slb组件云平台升级',
        //   id: 6,
        //   name: 'SLB组件升级',
        //   updateName: null,
        //   updateTime: null
        // }
      ],
      total: null,
      columnConfig: {
        minWidth: '180'
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 10,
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
      const { code, msg, data } = await api.maintenanceTypeList(params)
      if (code === 200) {
        this.total = data.total
        this.tableData = data.list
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
      this.$open('删除确认', '是否确认删除当前检修类型', async() => {
        const { msg, code } = await api.deleteMaintenanceType({ maintenanceTypeId: row.id })
        if (code === 200) {
          this.$message.success(msg)
          this.getTableList()
        } else {
          this.$message.error(msg)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.operantions-announcement {
  height: 100%;
  padding: 16px 20px;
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
}
</style>
