<template>
  <div class="sx-experiment">
    <!-- 类型切换 -->
    <div class="sx-experiment-header">
      <el-radio-group v-model="currentType" @input="handleRadioChange">
        <el-radio-button
          v-for="type in typeList"
          :key="type.id"
          :label="type.id"
        >{{ type.label }}</el-radio-button>
      </el-radio-group>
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
    <!-- 表格数据显示 -->
    <!-- <div class="table-info">

      <div class="table-header-btn">
        <el-button
          v-if="currentType === '1'"
          type="primary"
          @click="handleAddRow"
          >新增版本</el-button
        >
        <el-button
          v-if="currentType === '2'"
          type="primary"
          @click="handleSyncRow"
          >同步实验</el-button
        >
      </div>
      <ex-table
        :key="refreshKey"
        :dispaly-row-number="true"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
      >
        <template #buttonSlot="data">
          <div v-if="currentType === '1'" class="button-group">
            <el-button size="mini" type="text" @click="handleViewRow(data.row)"
              >查看</el-button
            >
            <el-button
              size="mini"
              type="text "
              @click="handleDeleteRow(data.row)"
              >删除</el-button
            >
          </div>
          <div v-if="currentType === '2'" class="button-group">
            <el-button size="mini" type="text" @click="handleViewRow(data.row)"
              >查看</el-button
            >
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog
      v-if="dialogInfo.dialogVisible"
      :title="dialogInfo.title"
      :visible.sync="dialogInfo.dialogVisible"
      :width="dialogInfo.dialogWidth"
      :top="dialogInfo.dialogTop"
    >
      <template v-if="dialogInfo.type === 'delete'">
        <div>确定删除当前实验场景？</div>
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
      <template v-else-if="dialogInfo.type === 'update'">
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
      <template v-else-if="dialogInfo.type === 'detail'">
        <div class="form-info">
          <basic-info
            :data="viewDetail.basicData"
            :fields="viewDetail.basicFields"
          >
          </basic-info>
          <div class="table-title">使用记录</div>
          <ex-table
            :displayPaping="false"
            :dispaly-row-number="true"
            :column-config="columnConfig"
            :table-fileds="viewDetail.tableFields"
            :data="viewDetail.tableData"
            :total="total"
            height="350px"
          ></ex-table>
        </div>
      </template>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </div>
    </el-dialog> -->
    <div class="cloudList">
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>云服务ECS</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>容器服务K8s版</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>容器镜像服务ACR</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>容器镜像服务ACR</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>容器镜像服务ACR</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
      <el-card class="box-card">
        <div slot="header" class="clearfix">
          <span>容器镜像服务ACR</span>
          <el-button
            style="float: right; padding: 3px 0"
            type="text"
          >详情信息</el-button>
        </div>
        <div v-for="o in 4" :key="o" class="text item">
          {{ "版本号 " + o }}
        </div>
      </el-card>
    </div>

  </div>
</template>

<script>
import api from '@/api/topic'
import BasicInfo from '@/views/task/task-config/components/basic-info.vue'
import _ from 'lodash'
import { mapGetters } from 'vuex'

const typeList = [
  { id: '1', label: '国网云(阿里)' },
  { id: '2', label: '国网云(华为)' }
]
// 运平台组件类型
const cloudPlatformList = [
  { id: 1, name: '网络' },
  { id: 2, name: '弹性计算' },
  { id: 3, name: '中间件' },
  { id: 4, name: '存储' },
  { id: 5, name: '数据库' },
  { id: 6, name: '大数据' },
  { id: 7, name: '监控运维' }
]
// 实验类型
const categoryList = [
  { id: 1, name: '3.16版本' },
  { id: 2, name: '2.18版本' }
]

const validateInteger = (rule, value, callback) => {
  const phoneReg = /^[1-9]\d*$/
  if (!phoneReg.test(value)) {
    callback(new Error('请输入用时且大于1的正整数！'))
  } else {
    callback()
  }
}
export default {
  name: 'Experiment',
  components: {
    BasicInfo
  },
  data() {
    return {
      typeList,
      currentType: '1',
      searchFields: [
        {
          span: 5,
          prop: 'category',
          label: '云平台版本',
          minWidth: '220',
          type: 'select',
          options: categoryList,
          optionConfig: { value: 'id', label: 'name' },
          config: { filterable: true }
        },
        {
          span: 5,
          prop: 'platform',
          label: '云平台组件',
          minWidth: '220',
          type: 'select',
          options: cloudPlatformList,
          optionConfig: { value: 'id', label: 'name' },
          config: { filterable: true }
        }
      ],
      searchData: {
        category: '',
        platform: ''
      },
      columnConfig: {
        minWidth: '200px'
      },
      tableData: [],
      total: 0,
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 10,
        currentPage: 1
      },
      dialogInfo: {
        dialogVisible: false,
        title: '新增实验',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null,
        dialogTop: '8vh'
      },
      viewDetail: {
        basicFields: [],
        basicData: {},
        tableFields: [
          {
            prop: 'trainingName',
            label: '活动名称',
            columnConfig: { minWidth: '240px' }
          },
          {
            prop: 'topicName',
            label: '课题名称',
            columnConfig: { minWidth: '240px' }
          },
          {
            prop: 'topicStatusName',
            label: '课题状态',
            columnConfig: { width: '120px' }
          },
          {
            prop: 'trainingUnitName',
            label: '所属单位',
            columnConfig: { width: '240px' }
          },
          {
            prop: 'createName',
            label: '创建人名称',
            columnConfig: { width: '140px' }
          },
          {
            prop: 'occupyStatusName',
            label: '占用状态',
            columnConfig: { width: '120px' }
          }
        ],
        tableData: []
      },
      addRowFields: [
        {
          span: 24,
          prop: 'name',
          label: '场景名称',
          type: 'input',
          config: {}
        },
        {
          span: 24,
          prop: 'introdution',
          label: '场景简介',
          type: 'textarea',
          config: {}
        },
        {
          span: 24,
          prop: 'topicTypeId',
          label: '课题分类',
          type: 'select',
          options: [],
          eventConfig: {
            change: (val) => this.handleSelectChange(val, 'topicTypeId')
          },
          config: { clearable: true },
          optionConfig: { value: 'id', label: 'name' }
        },
        {
          span: 24,
          prop: 'type',
          label: '云平台',
          type: 'select',
          options: cloudPlatformList,
          eventConfig: {
            change: (val) => this.handleSelectChange(val, 'type')
          },
          config: { clearable: true },
          optionConfig: { value: 'id', label: 'name' }
        },
        {
          span: 24,
          prop: 'category',
          label: '场景类别',
          type: 'select',
          options: categoryList,
          eventConfig: {
            change: (val) => this.handleSelectChange(val, 'category')
          },
          config: { clearable: true },
          optionConfig: { value: 'id', label: 'name' }
        },
        {
          span: 24,
          prop: 'duration',
          label: '建议用时(min)',
          type: 'input',
          config: { clearable: true, type: 'number' }
        },
        {
          span: 24,
          prop: 'describes',
          label: '备注',
          type: 'input',
          config: { clearable: true, type: 'textarea' }
        }
      ],
      addRowData: {
        name: null,
        topicTypeName: null,
        topicTypeId: null, // 课题类型
        platformName: null,
        categoryName: null,
        category: null, // 场景类别
        type: null, // 云平台类型  platform
        describes: null, // "描述"
        topicId: null, // 课题id
        introdution: null, // "简介"
        duration: null // 用时
      },
      addRules: {
        name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
        duration: [
          {
            required: true,
            message: '请输入用时且大于1的正整数！',
            trigger: 'blur'
          },
          { validator: validateInteger, trigger: 'blur' }
        ]
      },
      refreshKey: this.$uuid()
    }
  },
  mounted() {
    this.getOptions()
    this.initData()
  },
  computed: {
    ...mapGetters(['userId', 'userName']),
    tableFileds() {
      if (this.currentType === '1') {
        return [
          { prop: 'name', label: '场景名称', columnConfig: {}},
          // { prop: 'tem', label: '涉及云组件', columnConfig: {} },
          { prop: 'typeName', label: '云平台', columnConfig: {}},
          { prop: 'categoryName', label: '实验类别', columnConfig: {}},
          {
            prop: 'duration',
            label: '建议用时',
            columnConfig: { width: '80px' }
          },
          { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
          {
            prop: 'createTime',
            label: '创建时间',
            columnConfig: { width: '240px' }
          },
          {
            prop: 'updateTime',
            label: '更新时间',
            columnConfig: { width: '240px' }
          },
          // { prop: 'resel', label: '上下架', columnConfig: {} },
          {
            prop: 'drillCount',
            label: '实操次数',
            columnConfig: { width: '80px' }
          },
          {
            prop: '',
            label: '操作',
            columnConfig: { fixed: 'right' },
            slotName: 'buttonSlot'
          }
        ]
      }
      return [
        { prop: 'name', label: '场景名称', columnConfig: {}},
        { prop: 'productName', label: '场景产品', columnConfig: {}},
        { prop: 'typeName', label: '云平台', columnConfig: {}},
        { prop: 'categoryName', label: '实验类别', columnConfig: {}},
        {
          prop: 'influenceRangeName',
          label: '影响范围',
          columnConfig: { width: '80px' }
        },
        { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
        {
          prop: 'createTime',
          label: '创建时间',
          columnConfig: { width: '240px' }
        },
        {
          prop: 'updateTime',
          label: '更新时间',
          columnConfig: { width: '240px' }
        },
        {
          prop: 'syncTime',
          label: '同步时间',
          columnConfig: { width: '240px' }
        },
        // { prop: 'resel', label: '上下架', columnConfig: {} },
        { prop: 'occupyStatusName', label: '占用状态', columnConfig: {}},
        {
          prop: 'drillCount',
          label: '演练次数',
          columnConfig: { width: '80px' }
        },
        {
          prop: '',
          label: '操作',
          columnConfig: { fixed: 'right' },
          slotName: 'buttonSlot'
        }
      ]
    }
  },
  methods: {
    getOptions() {
      // 获取课题类型选项列表
      api.allTopicType().then((res) => {
        this.addRowFields.forEach((v) => {
          if (v.prop === 'topicTypeId') {
            v.options = res.data || []
          }
        })
      })
    },
    initData() {
      this.getTableList()
    },
    getTableList() {
      const params = {
        category: this.searchData?.category || '',
        type: this.searchData?.platform || '',
        pageSize: this.pageInfo.pageSize || 10,
        pageNum: this.pageInfo.currentPage || 1,
        flag: this.currentType
      }
      api.scenepagelist(params).then((res) => {
        this.tableData = res.data?.list || []
        this.total = res.data?.total || 0
      })
    },
    handleRadioChange() {
      this.refreshKey = this.$uuid()
      this.tableData = []
      // 重置查询参数
      for (const key in this.searchData) {
        this.searchData[key] = ''
      }
      // 重置分页参数
      this.pageInfo.pageSize = 10
      this.pageInfo.currentPage = 1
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
      // 重置分页参数
      this.pageInfo.pageSize = 10
      this.pageInfo.currentPage = 1
      this.getTableList()
    },
    handlePageChange() {
      this.getTableList()
    },
    // 新增数据
    handleAddRow() {
      this.dialogInfo.title = '新增实验'
      this.dialogInfo.type = 'add'
      this.dialogInfo.data = null
      this.dialogInfo.dialogWidth = '550px'
      this.dialogInfo.dialogTop = '8vh'
      for (const key in this.addRowData) {
        this.addRowData[key] = ''
      }
      this.dialogInfo.dialogVisible = true
    },
    // 编辑数据
    handleEditRow(row) {
      this.dialogInfo.title = '编辑实验'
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
      this.dialogInfo.title = '实验详情'
      this.dialogInfo.type = 'detail'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '70%'
      this.dialogInfo.dialogTop = '4vh'
      this.viewDetail.basicFields = _.cloneDeep(this.tableFileds).filter(
        (v) => v.prop
      )
      this.dialogInfo.dialogVisible = true
      api.thirdscenedetails({ sceneId: row.id || '' }).then((res) => {
        this.viewDetail.basicData = res.data || {}
        this.viewDetail.tableData = res.data?.historyVoList || []
      })
    },
    // 同步数据
    handleSyncRow() {
      const params = {
        userId: this.userId
      }
      api.syncthirdscenes(params).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.handleReset()
        } else {
          this.$message.error(res.msg)
        }
      })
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
        if (type === 'update') return this.updateRow()
        if (type === 'delete') return this.deleteRow()
      }
    },
    addRow() {
      const formData = {
        createName: this.userName,
        create: this.userId,
        ...this.addRowData
      }
      api.addscene(formData).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogVisible = false
          this.handleReset()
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
    },
    handleSelectChange(val, prop) {
      const selectField = this.addRowFields.find((v) => v.prop === prop)
      if (selectField) {
        const selectOption = selectField.options.find((o) => o.id === val)
        if (prop === 'topicTypeId') {
          this.addRowData.topicTypeName = selectOption ? selectOption.name : ''
        }
        if (prop === 'type') {
          this.addRowData.platformName = selectOption ? selectOption.name : ''
        }
        if (prop === 'category') {
          this.addRowData.categoryName = selectOption ? selectOption.name : ''
        }
      }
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
}
.text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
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
    margin-right: 50px;
    margin-bottom: 20px;
    width: calc(100% / 3 - 50px);
    min-width: 300px;
  }
  .cloudList{
    display: flex;
    flex-wrap: wrap;
    padding: 40px;
    height: calc(100% - 104px);
    overflow: auto;
  }
</style>
