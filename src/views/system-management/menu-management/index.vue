<template>
  <div v-loading="pageLoading" class="menu-management">
    <div class="header">
      <el-button type="primary" @click="handleRowAdd">新增菜单</el-button>
    </div>
    <div class="table-info">
      <ex-table
        :display-paping="false"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="formatTableData"
        row-key="rowId"
        height="calc(100% - 8px)"
        border
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
      >
        <template #isLastLevel="rowInfo">
          <div>{{ getLastLevelName(rowInfo) }}</div>
        </template>
        <template #nameSlot="rowInfo">
          <i v-if="rowInfo.row.isButton === 2" class="menu-sign"><svg-icon icon-class="menu" /></i>
          <i v-if="rowInfo.row.isButton === 1" class="button-sign"><svg-icon icon-class="button" /></i>
          <span>{{ rowInfo.row.name || '--' }}</span>
        </template>
        <template #path="rowInfo">
          <div>{{ getPathName(rowInfo) }}</div>
        </template>
        <template #buttonSlot="rowInfo">
          <div class="button-group">
            <el-button size="mini" type="text" @click="handleRowEdit(rowInfo)">编辑</el-button>
            <el-button size="mini" type="text" @click="handleRowDelete(rowInfo)">删除 </el-button>
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog v-if="dialogInfo.dialogVisible" :title="dialogInfo.title" :visible.sync="dialogInfo.dialogVisible" :width="dialogInfo.dialogWidth">
      <template v-if="dialogInfo.type === 'delete'">
        <div>确认删除当前数据？</div>
      </template>
      <template v-else>
        <div class="menu-info">
          <ex-form
            ref="menuForm"
            class="form-content"
            :fields="rowFields"
            :model="rowData"
            label-suffix="："
            label-width="100px"
            :rules="rules"
          />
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
import { getMenuTree, addMenu, updateMenu, deleteMenu } from '@/api/system'
import _ from 'lodash'
const typeOptions = [
  { value: '1', label: '菜单' },
  { value: '2', label: '按钮' }
]
const displayOptions = [
  { value: 1, label: '隐藏' },
  { value: 2, label: '显示' }
]
const lastLeveloptions = [
  { value: 1, label: '是' },
  { value: 2, label: '否' }
]
const buttonTypeOptions = [
  { value: 'add', label: '新增' },
  { value: 'delete', label: '删除' },
  { value: 'update', label: '编辑' },
  { value: 'release', label: '下发' }
]
export default {
  name: 'MenuManagement',
  data() {
    return {
      tableFileds: [
        { prop: 'name', label: '名称', columnConfig: { minWidth: 320 }, align: 'left', slotName: 'nameSlot' },
        { prop: 'title', label: '组件名称', columnConfig: { minWidth: 220 }},
        { prop: 'isLastLevel', label: '是否末级', columnConfig: { minWidth: 140 }, slotName: 'isLastLevel' },
        { prop: 'icon', label: '图标', columnConfig: { minWidth: 220 }},
        { prop: 'path', label: '菜单地址', columnConfig: { minWidth: 220 }, slotName: 'path' },
        // { prop: 'pid', label: '父id', columnConfig: {}},
        { prop: 'sort', label: '排序', columnConfig: { width: 130 }},
        // { prop: 'hierarchy', label: '层级', columnConfig: {}},
        // { prop: 'type', label: '类型', columnConfig: {}},
        // { prop: 'buttonType', label: '按钮类型', columnConfig: {}},
        { prop: '', label: '操作', slotName: 'buttonSlot', columnConfig: { minWidth: 180 }}
      ],
      columnConfig: {
        minWidth: '180'
      },
      tableData: [],
      dialogInfo: {
        dialogVisible: false,
        title: '新增菜单',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null
      },
      rowData: {
        type: '1', // 默认类型为菜单
        pid: '-1',
        title: '', // 组件名称
        name: '', // 名称
        icon: '',
        sort: '',
        path: '',
        param: '',
        buttonType: '',
        isLastLevel: '',
        hidden: '', // 隐藏菜单 1-隐藏 2-显示
        isButton: 2 // 1-按钮 2-菜单
      },
      pageLoading: false
      // rules: {
      //   type: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
      //   parentId: [{ required: true, message: '请选择父级菜单', trigger: 'change' }],
      //   title: [{ required: true, message: '请输入组件名称', trigger: 'blur' }],
      //   name: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
      //   icon: [],
      //   sort: [{ required: true, message: '请输入排序', trigger: 'blur' }],
      //   // path: [{ required: true, message: '请输入路径', trigger: 'blur' }],
      //   buttonType: [{ required: true, message: '请选择按钮类型', trigger: 'change' }],
      //   isLastLevel: [{ required: true, message: '请选择层级类型', trigger: 'change' }]
      // }
    }
  },
  computed: {
    formatTableData() {
      const data = _.cloneDeep(this.tableData)
      const showOperates = (data) => {
        data.forEach(item => {
          item.rowId = this.$uuid()
          const operates = item.operates || []
          const children = item.children || []
          if (item.isButton === 2) {
            item.type = '1'
          }
          if (item.isButton === 1) {
            item.type = '2'
          }
          item.children = [...children, ...operates]
          if (item.children && item.children.length) {
            showOperates(item.children)
          } else {
            item.children = null
          }
        })
      }
      showOperates(data)
      return data
    },
    menuList() {
      if (this.rowData.type === '2') {
        // 添加按钮，只能添加在末级菜单（页面）
        const menuData = _.cloneDeep(this.tableData)
        const setDisabled = (data) => {
          data.forEach(item => {
            const disabled = item.isLastLevel === 2 || item.isButton === 1
            this.$set(item, 'disabled', disabled)
            if (item.children) {
              setDisabled(item.children)
            }
          })
        }
        setDisabled(menuData)
        return menuData
      }
      // 添加页面，只能添加在菜单（页面）上面
      const children = _.cloneDeep(this.tableData)
      const setDisabled = (data) => {
        data.forEach(item => {
          const disabled = item.isButton === 1 || item.isLastLevel === 1
          this.$set(item, 'disabled', disabled)
          if (item.children) {
            setDisabled(item.children)
          }
        })
      }
      setDisabled(children)
      return [{ id: -1, name: '根节点', children: children }]
    },
    rowFields() {
      const refNode = this.$refs?.menuForm?.getRef()
      refNode && refNode.clearValidate()
      if (this.rowData.type === '2') {
        return [
          { span: 24, prop: 'type', label: '', type: 'radio-button', options: typeOptions, labelWidth: '16px', config: { disabled: false }},
          { span: 24, prop: 'pid', label: '父级菜单', type: 'cascader', options: this.menuList, config: { clearable: true, props: { checkStrictly: true, emitPath: false, value: 'id', label: 'name' }}},
          { span: 24, prop: 'name', label: '按钮名称', type: 'input', config: {}},
          // { span: 24, prop: 'buttonType', label: '按钮类型', type: 'select', options: buttonTypeOptions, config: { clearable: true }},
          { span: 24, prop: 'sort', label: '排序', type: 'input', config: {}},
          { span: 24, prop: 'path', label: '下发地址', type: 'input', config: {}}
        ]
      }
      return [
        { span: 24, prop: 'type', label: '', type: 'radio-button', options: typeOptions, labelWidth: '16px', config: { disabled: false }},
        { span: 24, prop: 'pid', label: '父级菜单', type: 'cascader', options: this.menuList, config: { clearable: true, props: { checkStrictly: true, emitPath: false, value: 'id', label: 'name' }}},
        { span: 24, prop: 'isLastLevel', label: '是否末级', type: 'select', options: lastLeveloptions, config: {}},
        { span: 24, prop: 'name', label: '菜单名称', type: 'input', config: {}},
        { span: 24, prop: 'title', label: '组件名称', type: 'input', config: {}},
        { span: 24, prop: 'hidden', label: '菜单显示', type: 'select', options: displayOptions, config: {}},
        { span: 24, prop: 'icon', label: '图标', type: 'input', config: {}},
        { span: 24, prop: 'sort', label: '排序', type: 'input', config: {}},
        { span: 24, prop: 'path', label: '菜单地址', type: 'input', config: {}}
      ]
    },
    rules() {
      if (this.rowData.type === '2') {
        return {
          type: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
          pid: [{ required: true, message: '请选择父级菜单', trigger: 'change' }],
          // title: [{ required: true, message: '请输入组件名称', trigger: 'blur' }],
          name: [{ required: true, message: '请输入按钮名称', trigger: 'blur' }],
          sort: [{ required: true, message: '请输入排序', trigger: 'blur' }]
          // path: [{ required: true, message: '请输入路径', trigger: 'blur' }],
          // buttonType: [{ required: true, message: '请选择按钮类型', trigger: 'change' }]
        }
      }
      return {
        type: [{ required: true, message: '请选择菜单类型', trigger: 'change' }],
        pid: [{ required: true, message: '请选择父级菜单', trigger: 'change' }],
        title: [{ required: true, message: '请输入组件名称', trigger: 'blur' }],
        name: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
        icon: [],
        sort: [{ required: true, message: '请输入排序', trigger: 'blur' }],
        // path: [{ required: true, message: '请输入路径', trigger: 'blur' }],
        // buttonType: [{ required: true, message: '请选择按钮类型', trigger: 'change' }],
        isLastLevel: [{ required: true, message: '请选择层级类型', trigger: 'change' }]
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
      this.pageLoading = true
      getMenuTree().then(res => {
        this.tableData = res.data
      }).finally(() => {
        this.pageLoading = false
      })
    },
    handleRowAdd() {
      this.dialogInfo.title = '新增菜单'
      this.dialogInfo.type = 'add'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '650px'
      const typeField = this.rowFields.find(v => v.prop === 'type')
      if (typeField) {
        typeField.config.disabled = false
      }
      for (const key in this.rowData) {
        this.rowData[key] = ''
      }
      this.rowData.type = '1'
      this.rowData.hidden = 2
      this.dialogInfo.dialogVisible = true
    },
    handleRowEdit(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = '编辑菜单'
      this.dialogInfo.type = 'update'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '550px'
      for (const key in this.rowData) {
        this.rowData[key] = row[key] || ''
        if (key === 'pid' && !this.rowData[key]) {
          this.rowData[key] = -1
        }
      }
      this.rowData.type = this.rowData.isButton === 1 ? '2' : '1'
      const typeField = this.rowFields.find(v => v.prop === 'type')
      if (typeField) {
        typeField.config.disabled = true
      }
      this.dialogInfo.dialogVisible = true
    },
    handleRowDelete(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.type = 'delete'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogVisible = true
    },
    handleConfirm() {
      const { type = 'add' } = this.dialogInfo
      let flag = true
      const refNode = this.$refs?.menuForm?.getRef()
      refNode && refNode.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
        }
      })
      if (flag) {
        this.dialogInfo.dialogVisible = false
        if (type === 'add') return this.addRow()
        if (type === 'delete') return this.deleteRow()
        if (type === 'update') return this.updateRow()
      }
    },
    deleteRow() {
      const selectRow = this.dialogInfo?.data
      deleteMenu({ id: selectRow?.id || '', type: selectRow.type || '1' }).then(res => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.getTableList()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    addRow() {
      const params = _.cloneDeep(this.rowData)
      if (params.type === '1') {
        // 添加菜单
        delete params.buttonType
        params.hierarchy = ''
        params.operates = []
        params.isButton = 2
      } else {
        // 添加按钮
        delete params.buttonType
        delete params.operates
        params.hierarchy = ''
        params.isButton = 1
        // params.color = ''
        // const item = _.cloneDeep(params)
        // params.operates = [item]
      }
      addMenu(params).then(res => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.getTableList()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    updateRow() {
      const params = _.cloneDeep(this.rowData)
      params.id = this.dialogInfo?.data?.id || ''
      if (params.type === '1') {
        // 修改菜单信息
        delete params.buttonType
        params.hierarchy = ''
        params.operates = []
      } else {
        // 修改按钮信息
        delete params.buttonType
        delete params.operates
        params.hierarchy = ''
        // params.color = ''
        // const item = _.cloneDeep(params)
        // params.operates = [item]
      }
      updateMenu(params).then(res => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.getTableList()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    getLastLevelName(rowInfo) {
      const { row } = rowInfo
      if (row?.isLastLevel === 1) return '是'
      if (row?.isLastLevel === 2) return '否'
      return '--'
    },
    getPathName(rowInfo) {
      const { row } = rowInfo
      return row.path || row.param || '--'
    }
  }
}
</script>
<style lang="scss" scoped>
.menu-management {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 8px;
  .header {
    width: 100%;
    text-align: right;
    margin-bottom: 8px;
  }
  .table-info {
    flex: 1;
    .button-group {
      text-align: left;
    }
    .menu-sign {
      color:#09B28E;
      margin-right: 8px;
      font-size: 16px;
    }
    .button-sign {
      color:#53A8FF;
      margin-right: 8px;
      font-size: 16px;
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
}
::v-deep .el-cascader {
  width: 100%;
}
::v-deep .el-select {
  width: 100%;
}
::v-deep .el-table {
  max-height: unset !important;
}
</style>
