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

      <el-button size="mini" type="primary" @click="popCreatRole(true, 'add')">新建角色</el-button>
    </div>
    <div class="table-info">
      <!--    -->
      <ex-table
        v-loading="loading"
        row-type="multiple"
        :dispaly-row-number="true"
        :page-config="pageConfig"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="100"
        :page-info.sync="pageInfo"
        height="calc(100vh - 120px)"
        :display-paping="false"
        border
        @page-change="handlePageChange"
      >
        <template #buttonSlot="{ row }">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="popCreatRole(true, 'edit', row)"
            >编辑查看</el-button>
            <el-button
              size="mini"
              type="text"
              @click="openDelPop(row)"
            >删除
            </el-button>
          </div>
        </template>
      </ex-table>
    </div>

    <el-dialog
      title=""
      :visible.sync="delVisible"
      width="50%"
      :before-close="handleClose"
      custom-class="delPop"
    >
      <div class="htitle">是否删除当前角色?</div>
      <div class="tip">
        【提示】删除角色后，角色所包含成员权限将会清空，请谨慎处理
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmDel">确认删除</el-button>
        <el-button @click="delVisible = false">取 消</el-button>
      </span>
    </el-dialog>
    <Creatrole
      v-if="creatVisible"
      :cur-row="curRow"
      :title="title"
      :creat-visible="creatVisible"
      :pop-type="popType"
      :submit-loading="submitLoading"
      @close="popCreatRole"
      @submitForm="submit"
    />
  </div>
</template>

<script>
import Creatrole from './components/CreatRole'
import { tableFileds, searchFields } from './data.js'
import { Message } from 'element-ui'
import {
  deleRoleItem,
  fetchRoleList,
  insertRole,
  updateRole,
  getMnuTree
} from '@/api/roleManage/index'

export default {
  name: '',
  components: { Creatrole },
  data() {
    return {
      searchFields,
      loading: false,
      searchParams: {
        status: ''
      },
      tableFileds: tableFileds,
      columnConfig: {
        minWidth: '180'
      },
      tableData: [],
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 10,
        currentPage: 1
      },

      // 删除pop
      delVisible: false,
      // 新建角色,
      creatVisible: false,
      popType: '',
      submitLoading: false,
      curRow: {}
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
      this.loading = true
      // const { currentPage, pageSize } = this.pageInfo;
      fetchRoleList({})
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            this.tableData = data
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
    popCreatRole(val, type, row) {
      this.creatVisible = val
      if (val) {
        this.popType = type
        this.title = type == 'edit' ? '编辑角色' : '新增角色'
      } else {
        this.popType = ''
        this.title = ''
      }
      if (type == 'edit') {
        this.curRow = row
      } else {
        this.curRow = {}
      }
    },

    openDelPop(row) {
      this.curRow = row
      this.delVisible = true
    },

    handleClose() {
      this.delVisible = false
    },

    // 删除

    async confirmDel() {
      const { msg, code } = await deleRoleItem(this.curRow.id)
      if (code == 200) {
        this.delVisible = false
        await this.getTableList()
        return
      } else {
        Message.warning(msg)
      }
    },

    // 提交
    submit(data) {
      const params =
        this.popType == 'add' ? { ...data } : { ...data, id: this.curRow.id }
      this.submitLoading = true
      const editAddRoleApi = this.popType == 'add' ? insertRole : updateRole
      editAddRoleApi(params)
        .then((res) => {
          this.submitLoading = false
          const msg = this.popType == 'add' ? '新增成功' : '修改成功'
          Message.success(msg)
          this.creatVisible = false
          this.getTableList()
        })
        .finally(() => (this.submitLoading = false))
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
    margin-bottom: 8px;
    .form-content {
      flex: 1;
    }
  }
  .table-info {
    flex: 1;
    overflow: hidden;
    .button-group {
      .el-table .el-button {
        padding: 0 !important;
      }
      .el-button {
        padding: 0;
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
}

::v-deep .el-dialog__body {
  padding: 16px 24px;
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

</style>
