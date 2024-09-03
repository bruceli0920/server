<template>
  <div class="fort-account">
    <div class="search-form">
      <ex-form
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        form-type="search"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        @on-reset="handleFormReset"
        @on-search="handleFormSearch"
      />
      <el-button size="mini" type="primary" @click="handleRowAdd">新增账号</el-button>
      <el-button size="mini" type="primary" @click="handleBatchDelete">删除账号</el-button>
      <el-button size="mini" type="primary" @click="handleDownloadTemplate">下载模板</el-button>
      <el-button size="mini" type="primary" @click="handleClickImport">导入数据</el-button>
    </div>
    <div class="table-info">
      <ex-table
        row-type="multiple"
        row-key="assetName"
        :dispaly-row-number="true"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="100"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
        @selection-change="handleSelectionChange"
      >
        <template #buttonSlot="rowInfo">
          <div class="button-group">
            <el-button size="mini" type="text" @click="handleRowEdit(rowInfo)">修改密码</el-button>
            <el-button size="mini" type="text" @click="handleRowDelete(rowInfo)">删 除 </el-button>
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog v-if="dialogInfo.dialogVisible" :title="dialogInfo.title" :visible.sync="dialogInfo.dialogVisible" :width="dialogInfo.dialogWidth">
      <template v-if="dialogInfo.type === 'delete' || dialogInfo.type === 'batchDelete' || dialogInfo.type === 'downLoad'">
        <div v-if="dialogInfo.type === 'downLoad'">确认下载数据模板？</div>
        <div v-else>是否删除当前选中数据？</div>
      </template>
      <template v-else-if="dialogInfo.type === 'add'">
        <div class="form-info">
          <ex-form
            ref="refForm"
            class="form-content"
            :fields="addRowFields"
            :model="addRowData"
            label-suffix="："
            label-width="100px"
            :rules="addRules"
          />
        </div>
      </template>
      <template v-else-if="dialogInfo.type === 'update'">
        <div class="form-info">
          <ex-form
            ref="refForm"
            class="form-content"
            :fields="updateRowFields"
            :model="updateRowData"
            label-suffix="："
            label-width="100px"
            :rules="updateRules"
          />
        </div>
      </template>
      <template v-else-if="dialogInfo.type === 'import'">
        <div class="form-info">
          <ex-form
            ref="refForm"
            class="form-content"
            :fields="importFields"
            :model="importData"
            label-suffix="："
            label-width="80px"
            :rules="importRules"
          >
            <template #fileImport="{ data }">
              <el-form-item :prop="data.prop" :label="data.label" :label-width="data.labelWidth || '80px'">
                <el-upload
                  ref="upload"
                  class="upload-demo"
                  action="/"
                  :multiple="false"
                  :file-list="fileList"
                  :show-file-list="false"
                  :auto-upload="false"
                  :on-change="handleFileChange"
                >
                  <div slot="trigger" class="file-select">
                    <el-input v-model="importData[`${data.prop}`]" readonly :clearable="true" />
                    <div class="select-button">
                      <el-button size="small" type="primary">浏 览</el-button>
                    </div>
                  </div>
                </el-upload>
              </el-form-item>
            </template>
          </ex-form>
        </div>
      </template>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import _ from 'lodash'
const listingStatusOptions = [
  { value: '', label: '全部' },
  { value: '0', label: '已下架' },
  { value: '1', label: '已上架' }
]
const settingOptions = [
  { value: '1', label: '国网云（阿里）' },
  { value: '2', label: '国网云（华为）' }
]
export default {
  name: 'FortAccount',
  data() {
    return {
      searchFields: [
        { span: 7, prop: 'type', label: '云平台类型', minWidth: '220', type: 'select', options: listingStatusOptions, config: { filterable: true }},
        { span: 6, prop: 'status', label: '实训状态', minWidth: '220', type: 'select', options: listingStatusOptions, config: { filterable: true }}
      ],
      searchData: {
        status: '',
        type: ''
      },
      tableFileds: [
        { prop: 'assetName', label: '账户', type: 'input', columnConfig: {}},
        { prop: 'assetNameEn', label: '密码', type: 'input', columnConfig: {}},
        { prop: 'assetCode', label: '所属云平台环境', type: 'input', columnConfig: {}},
        { prop: 'manageDepartment', label: '分配状态', type: 'input', columnConfig: {}},
        { prop: '', label: '操作', slotName: 'buttonSlot', columnConfig: {}}
      ],
      selectionList: [], // 表格选中行
      columnConfig: {
        minWidth: '180'
      },
      tableData: [],
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 30,
        currentPage: 1
      },
      dialogInfo: {
        dialogVisible: false,
        title: '新增菜单',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null
      },
      addRowFields: [
        { span: 24, prop: 'name', label: '账号', type: 'input', config: {}},
        { span: 24, prop: 'passWord', label: '密码', type: 'input', config: {}},
        { span: 24, prop: 'setting', label: '所属环境', type: 'select', options: settingOptions, config: { clearable: true }}
      ],
      addRowData: {
        name: '',
        passWord: '',
        setting: ''
      },
      addRules: {
        name: [{ required: true, message: '请输入账号', trigger: 'blur' }],
        passWord: [{ required: true, message: '请输入密码', trigger: 'blur' }],
        setting: [{ required: true, message: '请选择所属环境', trigger: 'change' }]
      },
      updateRowFields: [
        { span: 24, prop: 'oldPassWord', label: '原密码', type: 'input', config: {}},
        { span: 24, prop: 'newPassWord', label: '新密码', type: 'input', config: {}}
      ],
      updateRowData: {
        oldPassWord: '',
        newPassWord: ''
      },
      updateRules: {
        oldPassWord: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
        newPassWord: [{ required: true, message: '请输入新密码', trigger: 'blur' }]
      },
      importFields: [
        { span: 24, prop: 'file', label: '文件', slotName: 'fileImport' }
      ],
      importData: {
        file: ''
      },
      importRules: {
        file: [{ required: true, message: '请选择文件', trigger: 'change' }]
      },
      fileList: []
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    // 初始化数据
    initData() {
      this.getTableList()
    },
    // 查询表格数据
    getTableList() {
      const { currentPage, pageSize } = this.pageInfo
      this.tableData = Array.from({ length: pageSize }, (_, index) => {
        return {
          assetName: `表名${(pageSize * (currentPage - 1)) + index + 1}`,
          assetNameEn: `表英文名${(pageSize * (currentPage - 1)) + index + 1}`,
          assetCode: `资产编码${(pageSize * (currentPage - 1)) + index + 1}`,
          manageDepartment: `业务管理部门${(pageSize * (currentPage - 1)) + index + 1}`,
          publishDate: `发布日期${(pageSize * (currentPage - 1)) + index + 1}`
        }
      })
    },
    // 分页数据变化
    handlePageChange() {
      this.getTableList()
    },
    // 重置操作
    handleFormReset() {
      this.getTableList()
    },
    // 查询操作
    handleFormSearch() {
      this.getTableList()
    },
    // 新增数据
    handleRowAdd() {
      this.dialogInfo.title = '新增账号'
      this.dialogInfo.type = 'add'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '550px'
      for (const key in this.addRowData) {
        this.addRowData[key] = ''
      }
      this.dialogInfo.dialogVisible = true
    },
    // 修改当前行
    handleRowEdit(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = '修改密码'
      this.dialogInfo.type = 'update'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '550px'
      for (const key in this.updateRowData) {
        this.updateRowData[key] = ''
      }
      this.dialogInfo.dialogVisible = true
    },
    // 删除当前行
    handleRowDelete(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.type = 'delete'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogVisible = true
    },
    // 批量删除
    handleBatchDelete() {
      const { selectionList } = this
      if (!selectionList || !selectionList.length) return this.$message.warning('请选择数据')
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.type = 'batchDelete'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogVisible = true
    },
    // 下载模板
    handleDownloadTemplate() {
      this.dialogInfo.title = '下载模板'
      this.dialogInfo.type = 'downLoad'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogVisible = true
    },
    // 导入数据
    handleClickImport() {
      this.dialogInfo.title = '导入堡垒机账号'
      this.dialogInfo.type = 'import'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '30%'
      for (const key in this.importData) {
        this.importData[key] = ''
      }
      this.fileList = []
      this.dialogInfo.dialogVisible = true
    },

    // 确认操作
    handleConfirm() {
      const { type = 'add' } = this.dialogInfo
      let flag = true
      const formNode = this.$refs?.refForm?.getRef()
      formNode && formNode.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
        }
      })
      if (flag) {
        if (type === 'add') return this.addRow()
        if (type === 'update') return this.updateRow()
        if (type === 'delete') return this.deleteRow()
        if (type === 'batchDelete') return this.batchDelete()
        if (type === 'downLoad') return this.downLoadTemplate()
        if (type === 'import') return this.importDataFun()
      }
    },
    deleteRow() {
      // const params = this.dialogInfo?.data
    },
    addRow() {
      // const params = this.dialogInfo?.data
      const refNode = this.$refs?.refForm?.getRef()
      refNode && refNode.validate((valid) => {
        if (valid) {
        }
      })
    },
    updateRow() {
      // const params = this.dialogInfo?.data
      const refNode = this.$refs?.refForm?.getRef()
      refNode && refNode.validate((valid) => {
        if (valid) {
        }
      })
    },
    batchDelete() {},
    downLoadTemplate() {},
    importDataFun() {},
    handleFileChange(file, fileList) {
      this.fileList = [file]
      this.importData.file = file.name
    },
    handleSelectionChange(selection) {
      this.selectionList = selection
    }
  }
}
</script>
<style lang="scss" scoped>
.fort-account {
    padding: 20px;
    display: flex;
    flex-direction: column;
    height: 100%;
    .search-form {
      display: flex;
      justify-content: space-between;
      .form-content {
        flex: 1;
      }
    }
    .table-info {
      flex: 1;
       height: calc(100% - 62px);
      .button-group {
        .el-table .el-button {
          padding: 0 16px !important;
        }
      }
    }
}
.file-select {
  display: flex;
  .select-button {
    margin-left: 16px;
  }
}
::v-deep .el-upload {
  width: 100%;
}
::v-deep .el-select {
  width: 100%;
}
</style>

