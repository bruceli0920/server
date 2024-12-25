<template>
  <div class="sx-experiment">
    <!-- 类型切换 -->
    <div class="sx-experiment-header">
      <el-radio-group v-model="platformType" @input="handleRadioChange">
        <el-radio-button
          v-for="type in typeList"
          :key="type.id"
          :label="type.id"
        >{{ type.label }}</el-radio-button>
      </el-radio-group>
      <el-button
        size="mini"
        type="primary"
        @click="handleAddRow"
      >新增云平台版本</el-button>
    </div>
    <!-- 查询条件 -->
    <ex-form
      ref="systemForm"
      form-type="search"
      :fields="searchFields"
      :model="searchData"
      label-suffix="："
      label-width="100px"
      @on-search="handleSearch"
      @on-reset="handleReset"
    />
    <div class="cloudList">
      <template v-for="item in tableData">
        <el-card :key="item.id" class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ item.name }}</span>
            <el-button
              style="float: right; padding: 3px 0"
              type="text"
              @click="handleAddItem(item)"
            >新增组件版本</el-button>
          </div>
          <template v-if="item.maintenanceVersions && item.maintenanceVersions.length">
            <div v-for="o in item.maintenanceVersions" :key="o.id" class="text item">
              <div class="item-info">版本号：{{ o.currentVersion || '--' }}</div>
              <div class="item-info">版本更新时间：{{ o.versionUpdateTime || '--' }}</div>
              <div class="item-info">版本描述：{{ o.versionDesc || '--' }}</div>
            </div>
          </template>
        </el-card>
      </template>
    </div>
    <el-dialog
      v-if="dialogInfo.dialogVisible"
      :title="dialogInfo.title"
      :visible.sync="dialogInfo.dialogVisible"
      :width="dialogInfo.dialogWidth"
      :top="dialogInfo.dialogTop"
    >
      <template v-if="dialogInfo.type === 'delete'">
        <div>确定删除当前版本？</div>
      </template>
      <template v-else-if="dialogInfo.type === 'add'">
        <div class="form-info">
          <ex-form
            ref="refForm"
            class="form-content"
            :fields="addRowFields"
            :model="addRowData"
            label-suffix="："
            label-width="140px"
            :rules="addRules"
          />
        </div>
      </template>
      <template v-else-if="dialogInfo.type === 'addItem'">
        <div class="form-info">
          <ex-form
            ref="refForm"
            class="form-content"
            :fields="addItemFields"
            :model="addItemData"
            label-suffix="："
            label-width="140px"
            :rules="addItemRules"
          />
        </div>
      </template>
      <template v-else-if="dialogInfo.type === 'detail'">
        <div class="form-info">
          <template
            v-if="viewDetail.basicData.maintenanceVersions"
          >
            <basic-info
              v-for="item in viewDetail.basicData.maintenanceVersions"
              :key="item.id"
              :data="item"
              :fields="viewDetail.basicFields"
            />
          </template>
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
import api from '@/api/maintenance'
import topicApi from '@/api/topic'
import _ from 'lodash'
import { mapGetters } from 'vuex'
import BasicInfo from '@/views/task/task-config/components/basic-info.vue'

const typeList = [
  { id: '1', label: '国网云(阿里)' },
  { id: '2', label: '国网云(华为)' }
]
export default {
  name: 'Maintenance',
  components: {
    BasicInfo
  },
  data() {
    return {
      typeList,
      platformType: '1',
      searchFields: [
        {
          span: 5,
          prop: 'platformVersion',
          label: '云平台版本',
          minWidth: '220',
          type: 'select',
          options: [],
          optionConfig: { value: 'id', label: 'name' },
          config: { filterable: true }
        },
        {
          span: 5,
          prop: 'componentType',
          label: '云平台组件',
          minWidth: '220',
          type: 'select',
          options: [],
          optionConfig: { value: 'id', label: 'name' },
          config: { filterable: true }
        }
      ],
      searchData: {
        platformVersion: '',
        componentType: ''
      },
      columnConfig: {
        minWidth: '200px'
      },
      tableData: [],
      total: 0,
      dialogInfo: {
        dialogVisible: false,
        title: '新增实验',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null,
        dialogTop: '8vh'
      },
      viewDetail: {
        basicFields: [
          { prop: 'currentVersion', label: '云平台组件版本', columnConfig: {}},
          { prop: 'versionUpdateTime', label: '版本更新时间', columnConfig: {}},
          { prop: 'versionDesc', label: '版本描述', columnConfig: {}}
        ],
        basicData: {}
      },
      addRowFields: [
        {
          span: 24,
          prop: 'platformType',
          label: '云平台类型',
          type: 'select',
          options: typeList,
          config: { },
          disabled: true,
          optionConfig: { value: 'id', label: 'label' }
        },
        {
          span: 24,
          prop: 'platformVersion',
          label: '云平台版本',
          // type: 'select',
          // options: [],
          // config: {},
          // optionConfig: { value: 'id', label: 'name' }
          type: 'input',
          config: {}
        },
        {
          span: 24,
          prop: 'versionUpdateTime',
          label: '版本更新时间',
          type: 'date',
          config: { type: 'datetime', valueFormat: 'yyyy-MM-dd HH:mm:ss' }
        },
        {
          span: 24,
          prop: 'versionDesc',
          label: '版本描述',
          type: 'input',
          config: { type: 'textarea', autosize: { minRows: 2, maxRows: 6 }}
        }
      ],
      addRowData: {
        platformType: '',
        platformVersion: '',
        versionUpdateTime: '',
        versionDesc: ''
      },
      addRules: {
        platformType: [{ required: true, message: '请选择云平台类型', trigger: 'blur' }],
        platformVersion: [{ required: true, message: '请选择云平台版本', trigger: 'blur' }],
        versionUpdateTime: [{ required: true, message: '请输选择版本更新时间', trigger: 'blur' }]
      },
      addItemFields: [
        {
          span: 24,
          prop: 'moduleName',
          label: '组件名称',
          type: 'input',
          config: {},
          disabled: true
        },
        {
          span: 24,
          prop: 'platformType',
          label: '云平台类型',
          type: 'select',
          options: typeList,
          config: {},
          disabled: true,
          optionConfig: { value: 'id', label: 'label' }
        },
        {
          span: 24,
          prop: 'platformVersion',
          label: '云平台版本',
          type: 'select',
          options: [],
          config: {},
          disabled: true,
          optionConfig: { value: 'id', label: 'name' }
        },
        {
          span: 24,
          prop: 'componentType',
          label: '云平台组件类型',
          type: 'select',
          options: [],
          config: { clearable: true },
          optionConfig: { value: 'id', label: 'name' }
        },
        {
          span: 24,
          prop: 'currentVersion',
          label: '云平台组件版本',
          type: 'input',
          config: {}
        },
        {
          span: 24,
          prop: 'versionUpdateTime',
          label: '版本更新时间',
          type: 'date',
          config: { type: 'datetime', valueFormat: 'yyyy-MM-dd HH:mm:ss' }
        },
        {
          span: 24,
          prop: 'versionDesc',
          label: '版本描述',
          type: 'input',
          config: { type: 'textarea', autosize: { minRows: 2, maxRows: 6 }}
        }
      ],
      addItemData: {
        moduleName: '',
        platformType: '',
        platformVersion: '',
        componentType: '',
        currentVersion: '',
        versionUpdateTime: ''
      },
      addItemRules: {
        moduleName: [{ required: true, message: '请输入组件名称', trigger: 'blur' }],
        platformType: [{ required: true, message: '请选择云平台类型', trigger: 'blur' }],
        platformVersion: [{ required: true, message: '请选择云平台版本', trigger: 'blur' }],
        componentType: [{ required: true, message: '请选择组件类型', trigger: 'blur' }],
        currentVersion: [{ required: true, message: '请输入组件版本', trigger: 'blur' }],
        versionUpdateTime: [{ required: true, message: '请输选择版本更新时间', trigger: 'blur' }]
      },
      cloudPlatformList: [],
      platformVersionList: []
    }
  },
  mounted() {
    this.getOptions()
  },
  computed: {
    ...mapGetters(['userId', 'userName'])
  },
  methods: {
    getOptions() {
      // 云平台版本选项列表
      api.platformVersionList({ platformType: this.platformType }).then(res => {
        this.platformVersionList = (res.data || []).map(v => {
          return { id: v, name: v }
        })
        this.searchFields[0].options = this.platformVersionList
        this.addRowFields.forEach(v => {
          if (v.prop === 'platformVersion') {
            v.options = this.platformVersionList
            this.searchData.platformVersion = this.platformVersionList[0]?.id
            this.initData()
          }
        })
      })
      // 云平台组件选项列表
      topicApi.sceneLabelList().then(res => {
        this.cloudPlatformList = (res.data || []).map(v => {
          return { ...v, name: v.label }
        })
        this.searchFields[1].options = this.cloudPlatformList
        this.addRowFields.forEach(v => {
          if (v.prop === 'componentType') {
            v.options = this.cloudPlatformList
          }
        })
        this.addItemFields.forEach(v => {
          if (v.prop === 'componentType') {
            v.options = this.cloudPlatformList
          }
        })
      })
    },
    initData() {
      this.getTableList()
    },
    getTableList() {
      const params = {
        platformType: this.platformType,
        platformVersion: this.searchData.platformVersion,
        componentType: this.searchData.componentType
      }
      api.maintenanceVersionList(params).then((res) => {
        this.tableData = res.data || []
        this.total = res.data?.length || 0
      })
    },
    handleRadioChange() {
      this.tableData = []
      // 重置查询参数
      for (const key in this.searchData) {
        this.searchData[key] = ''
      }
      this.getTableList()
    },
    handleSearch() {
      this.getTableList()
    },
    handleReset() {
      // 重置查询参数
      for (const key in this.searchData) {
        this.searchData[key] = ''
      }
      this.getTableList()
    },
    handlePageChange() {
      this.getTableList()
    },
    // 新增云平台版本
    handleAddRow() {
      this.dialogInfo.title = '新增云平台版本'
      this.dialogInfo.type = 'add'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '550px'
      this.dialogInfo.dialogTop = '8vh'
      for (const key in this.addRowData) {
        this.addRowData[key] = ''
      }
      this.addRowData.platformType = this.platformType
      this.dialogInfo.dialogVisible = true
    },
    // 新增组件版本
    handleAddItem(item) {
      console.log(item, 'ttt')
      this.dialogInfo.title = '新增组件版本'
      this.dialogInfo.type = 'addItem'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '550px'
      this.dialogInfo.dialogTop = '8vh'
      for (const key in this.addItemData) {
        this.addItemData[key] = ''
      }
      this.addItemData.moduleName = item.name // 组件名称
      this.addItemData.platformType = this.platformType // 云平台类型
      this.addItemData.platformVersion = this.searchData.platformVersion // 云平台版本
      const selectField = this.addItemFields.find(v => v.prop === 'platformVersion')
      if (selectField) {
        selectField.options = this.platformVersionList
      }
      this.dialogInfo.dialogVisible = true
    },
    // 编辑数据
    handleEditRow(row) {
      this.dialogInfo.title = '编辑版本'
      this.dialogInfo.type = 'update'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '550px'
      this.dialogInfo.dialogTop = '8vh'
      for (const key in this.addRowData) {
        this.addRowData[key] = ''
      }
      this.dialogInfo.dialogVisible = true
    },
    // 删除数据
    handleDeleteRow(row) {
      this.dialogInfo.title = '删除确认'
      this.dialogInfo.type = 'delete'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.dialogTop = '15vh'
      this.dialogInfo.dialogVisible = true
    },
    // 查看数据
    handleViewRow(row) {
      console.log(row)
      this.dialogInfo.title = '查看详情'
      this.dialogInfo.type = 'detail'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '70%'
      this.dialogInfo.dialogTop = '4vh'
      this.viewDetail.basicData = _.cloneDeep(row)
      this.dialogInfo.dialogVisible = true
    },
    // 确认操作
    handleConfirm() {
      const { type = 'add' } = this.dialogInfo
      let flag = true
      const formNode = this.$refs?.refForm?.getRef()
      formNode &&
        formNode.validate((valid) => {
          if (valid) {
            flag = true
          } else {
            flag = false
          }
        })
      if (flag) {
        if (type === 'add') return this.addRow()
        if (type === 'addItem') return this.addItem()
        if (type === 'update') return this.updateRow()
        if (type === 'delete') return this.deleteRow()
      }
    },
    addRow() {
      const formData = {
        ...this.addRowData
      }
      api.addMaintenanceVersion(formData).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogVisible = false
          api.platformVersionList({ platformType: this.platformType }).then(res => {
            this.platformVersionList = (res.data || []).map(v => {
              return { id: v, name: v }
            })
            this.searchFields[0].options = this.platformVersionList
            this.addRowFields.forEach(v => {
              if (v.prop === 'platformVersion') {
                v.options = this.platformVersionList
                this.searchData.platformVersion = this.platformVersionList[0]?.id
              }
            })
            this.getTableList()
          })
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    addItem() {
      const formData = {
        ...this.addItemData
      }
      api.addMaintenanceVersion(formData).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogVisible = false
          this.getTableList()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    updateRow() {},
    deleteRow() {
      const data = {
        sceneId: this.dialogInfo.data?.id || ''
      }
      api.deletescene(data).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogVisible = false
          this.handleReset()
        } else {
          this.$message.error(res.msg)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.sx-experiment {
  width: 100%;
  height: 100%;
  padding: 16px 20px;
  .sx-experiment-header {
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
  }
  .table-info {
    position: relative;
    height: calc(100% - 120px);
    .table-header-btn {
      position: absolute;
      right: 0;
      top: -58px;
    }
  }
}
.form-info {
  .table-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  ::v-deep .el-input__inner {
    width: 240px;
  }
}
.text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }
  .clearfix {
    display: flex;
    align-items: center;
    justify-content: space-between;
    span {
      flex: 1;
    }
  }
  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }
  .clearfix:after {
    clear: both
  }

  .box-card {
    margin-right: 12px;
    margin-bottom: 12px;
    width: calc(100% / 5 - 12px);
    min-width: 280px;
    height: 340px;
    display: flex;
    flex-direction: column;
  }
  .cloudList{
    display: flex;
    flex-wrap: wrap;
    padding: 16px;
    height: calc(100% - 104px);
    overflow: auto;
    .item-info {
      margin-bottom: 8px;
      word-break: break-word;
    }
    ::v-deep .el-card__body {
      flex: 1;
      overflow: auto;
    }
  }
</style>
