<template>
  <div class="sx-experiment">
    <!-- 类型切换 -->
    <div class="sx-experiment-header">
      <el-radio-group v-model="currentType" @input="handleRadioChange">
        <el-radio-button v-for="type in typeList" :key="type.id" :label="type.id">{{ type.label }}</el-radio-button>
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
    <div class="table-info">
      <!-- 操作按钮 -->
      <div class="table-header-btn">
        <el-button v-if="currentType === '1'" type="primary" @click="handleAddRow">注册实验</el-button>
        <!-- <el-button v-if="currentType === '2'" type="primary" @click="handleSyncRow">同步实验</el-button> -->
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
        border
        @page-change="handlePageChange"
      >
        <template #recommend="recommendData">
          <span :class="[recommendData.row.recommend == 1 ? 'on-text-color' : 'off-text-color']">{{ recommendData.row.recommend == 1 ? '是' : '否' }}</span>
        </template>
        <template #onOrOff="onOrOffData">
          <span :class="[onOrOffData.row.onOffStatus == 1 ? 'on-text-color' : 'off-text-color']">{{ onOrOffData.row.onOffStatus == 1 ? '已上架' : '已下架' }}</span>
        </template>
        <template #buttonSlot="data">
          <div v-if="currentType==='1'" class="button-group">
            <!-- <el-button size="mini" type="text" @click="handleEditRow(data.row, true)">编辑</el-button> -->
            <el-button size="mini" type="text" @click="handleViewRow(data.row)">查看</el-button>
            <!-- <el-button size="mini" type="text " @click="showTag(data.row)">标签</el-button> 科研分支功能-->
            <el-button size="mini" type="text " @click="updateoOnOffStatus(data.row)">
              <span :class="[data.row.onOffStatus == 1 ? 'off-text-color' : 'on-text-color']">{{ data.row.onOffStatus == 1 ? '下架' : '上架' }}</span>
            </el-button>
            <el-button size="mini" type="text " :disabled="data.row.onOffStatus == 1" @click="handleDeleteRow(data.row)">注销</el-button>
          </div>
          <div v-if="currentType==='2'" class="button-group">
            <el-button size="mini" type="text" @click="handleViewRow(data.row)">查看</el-button>
            <!-- <el-button size="mini" type="text " @click="showTag(data.row)">标签</el-button> 科研分支功能-->
            <el-button size="mini" type="text " @click="updateoOnOffStatus(data.row)">
              <span :class="[data.row.onOffStatus == 1 ? 'off-text-color' : 'on-text-color']">{{ data.row.onOffStatus == 1 ? '下架' : '上架' }}</span>
            </el-button>
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog v-if="dialogInfo.dialogVisible" :title="dialogInfo.title" :visible.sync="dialogInfo.dialogVisible" :width="dialogInfo.dialogWidth" :top="dialogInfo.dialogTop">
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
          <basic-info :data="viewDetail.basicData" :fields="viewDetail.basicFields" />
          <div  class="table-title" >{{this.currentType === '1' ? "使用记录":"应用列表"}}</div>
          <ex-table
            :display-paping="false"
            :dispaly-row-number="true"
            :column-config="columnConfig"
            :table-fileds="viewDetail.tableFields"
            :data="viewDetail.tableData"
            :total="total"
            height="350px"
          />
        </div>
      </template>
      <template v-else-if="dialogInfo.type === 'tag'">
        <div v-loading="dialogInfo.loading" class="form-info">
          <el-row class="tag-item tag-item-flex">
            <span class="tag-item-label">场景名称：</span>
            <span class="tag-item-value">{{ tagInfo.sceneName || '--' }}</span>
          </el-row>
          <el-row class="tag-item">
            <div class="tag-item-title">
              <span class="tag-item-title">标签列表</span>
              <el-checkbox v-model="checkAll" :indeterminate="indeterminate" @change="changeCheckAll">全选</el-checkbox><span><span class="num">{{ tagInfo.list.length }}</span>/{{ allTagList.length }}</span>
            </div>
            <div class="tag-item-content">
              <el-checkbox-group v-model="tagInfo.list" @change="handleItemChange">
                <el-checkbox v-for="item in allTagList" :key="item.id" :label="item.id">{{ item.label || '--' }}</el-checkbox>
              </el-checkbox-group>
            </div>
          </el-row>
          <el-row class="tag-item">
            <div class="tag-item-title">难易程度</div>
            <div class="tag-item-content">
              <el-radio-group v-model="tagInfo.difficulty">
                <el-radio v-for="item in difficultyList" :key="item.id" :label="item.id">{{ item.name }}</el-radio>
              </el-radio-group>
            </div>
          </el-row>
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
import api from '@/api/topic'
import BasicInfo from '@/views/task/task-config/components/basic-info.vue'
import _ from 'lodash'
import { mapGetters } from 'vuex'

const typeList = [
  { id: '1', label: '实操场景' },
  { id: '2', label: '故障场景' }
]
// 运平台类型
const cloudPlatformList = [
  { id: 1, name: '国网云(阿里)' },
  { id: 2, name: '国网云(华为)' }
]
// 实验类型
const categoryList = [
  { id: 1, name: '运营类' },
  { id: 2, name: '运维类' }
]
// 难易程度
const difficultyList = [
  { id: 1, name: '简单' },
  { id: 2, name: '一般' },
  { id: 3, name: '困难' }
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
      difficultyList,
      currentType: '1',
      searchFields: [
        {
          span: 5,
          prop: 'category',
          label: '实验类别',
          minWidth: '220',
          type: 'select',
          options: categoryList,
          optionConfig: { value: 'id', label: 'name' },
          config: { filterable: true }
        },
        {
          span: 5,
          prop: 'platform',
          label: '云平台',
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
        pageSize: 20,
        currentPage: 1
      },
      dialogInfo: {
        dialogVisible: false,
        title: '新增实验',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null,
        dialogTop: '8vh',
        loading: false
      },
      viewDetail: {
        basicFields: [],
        basicData: {},
        tableFields: [
          { prop: 'trainingName', label: '活动名称', columnConfig: { minWidth: '240px' }},
          { prop: 'topicName', label: '课题名称', columnConfig: { minWidth: '240px' }},
          { prop: 'topicStatusName', label: '课题状态', columnConfig: { width: '120px' }},
          { prop: 'trainingUnitName', label: '所属单位', columnConfig: { width: '240px' }},
          { prop: 'createName', label: '创建人名称', columnConfig: { width: '140px' }},
          { prop: 'occupyStatusName', label: '占用状态', columnConfig: { width: '120px' }}
        ],
        tableData: []
      },
      addRowFields: [
        { span: 24, prop: 'name', label: '场景名称', type: 'input', config: {}},
        { span: 24, prop: 'introdution', label: '场景简介', type: 'textarea', config: {}},
        { span: 24, prop: 'topicTypeId', label: '课题分类', type: 'select', options: [], eventConfig: { change: val => this.handleSelectChange(val, 'topicTypeId') }, config: { clearable: true }, optionConfig: { value: 'id', label: 'name' }},
        { span: 24, prop: 'type', label: '云平台', type: 'select', options: cloudPlatformList, eventConfig: { change: val => this.handleSelectChange(val, 'type') }, config: { clearable: true }, optionConfig: { value: 'id', label: 'name' }},
        { span: 24, prop: 'category', label: '场景类别', type: 'select', options: categoryList, eventConfig: { change: val => this.handleSelectChange(val, 'category') }, config: { clearable: true }, optionConfig: { value: 'id', label: 'name' }},
        { span: 24, prop: 'difficulty', label: '难易程度', type: 'select', options: difficultyList, eventConfig: { change: val => this.handleSelectChange(val, 'difficulty') }, config: { clearable: true }, optionConfig: { value: 'id', label: 'name' }},
        { span: 24, prop: 'productId', label: '关联产品', type: 'select', options: [], eventConfig: { change: val => this.handleSelectChange(val, 'productId') }, config: { clearable: true }, optionConfig: { value: 'id', label: 'name' }},
        { span: 24, prop: 'duration', label: '建议用时(min)', type: 'input', config: { clearable: true, type: 'number' }},
        {
          span: 24,
          prop: 'recommend',
          label: '推荐',
          type: 'switch',
          config: {
            activeValue: 1,
            activeText: '是',
            inactiveValue: 0,
            inactiveText: '否'
          }
        },
        { span: 24, prop: 'knowdescribes', label: '知识点', type: 'input', config: { clearable: true, type: 'textarea' }},
        { span: 24, prop: 'stepdescribes', label: '步骤详情', type: 'input', config: { clearable: true, type: 'textarea' }}
      ],
      addRowData: {
        name: null,
        topicTypeName: null,
        topicTypeId: null, // 课题类型
        platformName: null,
        categoryName: null,
        cloudComponents:null,//涉及云组件
        category: null, // 场景类别
        type: null, // 云平台类型  platform
        knowdescribes: null, // "知识点"
        stepdescribes: null, // "步骤详情"
        topicId: null, // 课题id
        introdution: null, // "简介"
        recommend: 1, // "推荐"
        difficulty: null, // "难易程度"
        productId: null, // "关联产品"
        duration: null // 用时
      },
      addRules: {
        // li*修改报错，暂时注销
        // name: [{ required: true, message: '请输入名称', trigger: 'blur' }, this.$callbackValidateInput('输入的内容包含非法字符')],
        name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
        duration: [
          {
            required: true,
            message: '请输入用时且大于1的正整数！',
            trigger: 'blur'
          },
          { validator: validateInteger, trigger: 'blur' }
        ],
        // li*修改报错，暂时注销
        // topicTypeId: [{ required: true, message: '此项必填', trigger: 'blur' }],
        // describes: [this.$callbackValidateInput('输入的内容包含非法字符')],
        // introdution: [this.$callbackValidateInput('输入的内容包含非法字符')],
        // type: [{ required: true, message: '此项必填', trigger: 'blur' }],
        // difficulty: [{ required: true, message: '此项必填', trigger: 'change' }],
        // productId: [{ required: true, message: '此项必填', trigger: 'change' }],
        // category: [{ required: true, message: '此项必填', trigger: 'blur' }]
      },
      refreshKey: this.$uuid(),
      allTagList: [], // 全量标签数据
      checkAll: false,
      indeterminate: false,
      tagInfo: {
        sceneName: '',
        list: [], // 标签数据
        difficulty: [], // 难易程度 1简单 2一般 3困难
        sceneId: '' // 场景id
      }
    }
  },
  computed: {
    ...mapGetters([
      'userId',
      'userName'
    ]),
    tableFileds() {
      if (this.currentType === '1') {
        return [
          { prop: 'name', label: '场景名称', columnConfig: {}},
          { prop: 'typeName', label: '云平台', columnConfig: {}},
          { prop: 'categoryName', label: '实验类别', columnConfig: {}},
          { prop: 'cloudComponents', label: '涉及云组件', columnConfig: {}},
          { prop: 'duration', label: '建议用时', columnConfig: { width: '80px' }},
          { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
          { prop: 'recommend', label: '是否推荐', columnConfig: { width: '90px' }, slotName: 'recommend' },
          { prop: 'onOrOff', label: '上架状态', columnConfig: { width: '90px' }, slotName: 'onOrOff' },
          { prop: 'createTime', label: '创建时间', columnConfig: { width: '240px' }},
          { prop: 'updateTime', label: '更新时间', columnConfig: { width: '240px' }},
          { prop: 'drillCount', label: '实操次数', columnConfig: { width: '80px' }},
          { prop: '', label: '操作', columnConfig: { fixed: 'right', minWidth: '220px' }, slotName: 'buttonSlot' }
        ]
      }
      return [
        { prop: 'name', label: '故障名称', columnConfig: {}},
        { prop: 'productName', label: '场景产品', columnConfig: {}},
        { prop: 'typeName', label: '云平台', columnConfig: {}},
        { prop: 'categoryName', label: '实验类别', columnConfig: {}},
        { prop: 'influenceRangeName', label: '影响范围', columnConfig: { width: '80px' }},
        { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
        { prop: 'createTime', label: '创建时间', columnConfig: { width: '240px' }},
        { prop: 'onOrOff', label: '上架状态', columnConfig: { width: '90px' }, slotName: 'onOrOff' },
        { prop: 'updateTime', label: '更新时间', columnConfig: { width: '240px' }},
        { prop: 'syncTime', label: '同步时间', columnConfig: { width: '240px' }},
        // { prop: 'resel', label: '上下架', columnConfig: {} },
        { prop: 'occupyStatusName', label: '占用状态', columnConfig: {}},
        { prop: 'drillCount', label: '演练次数', columnConfig: { width: '80px' }},
        { prop: '', label: '操作', columnConfig: { fixed: 'right', minWidth: '220px' }, slotName: 'buttonSlot' }
      ]
    }
  },
  mounted() {
    this.getOptions()
    this.initData()
  },
  methods: {
    getOptions() {
      // 获取课题类型选项列表
      api.allTopicType().then((res) => {
        this.addRowFields.forEach(v => {
          if (v.prop === 'topicTypeId') {
            v.options = res.data || []
          }
        })
      })
      api.sceneLabelList().then(res => {
        if (res.code === 200) {
          this.allTagList = res.data
          this.addRowFields.forEach(v => {
            if (v.prop === 'productId') {
              v.options = (res.data || []).map(v => {
                return { id: v.id, name: v.label }
              })
            }
          })
        }
      })
    },
    initData() {
      this.getTableList()
    },
    getTableList() {
      const params = {
        category: this.searchData?.category || '',
        type: this.searchData?.platform || '',
        pageSize: this.pageInfo.pageSize || 20,
        pageNum: this.pageInfo.currentPage || 1,
        flag: this.currentType
      }
      api.scenepagelist(params).then(res => {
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
      this.pageInfo.pageSize = 20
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
      this.pageInfo.pageSize = 20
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
      this.dialogInfo.dialogWidth = '650px'
      this.dialogInfo.dialogTop = '8vh'
      for (const key in this.addRowData) {
        this.addRowData[key] = ''
      }
      this.addRowData.recommend = 1 // 默认推荐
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
      this.viewDetail.basicFields = _.cloneDeep(this.tableFileds).filter(v => v.prop)
      this.dialogInfo.dialogVisible = true
      api.thirdscenedetails({ sceneId: row.id || '' }).then(res => {
        this.viewDetail.basicData = res.data || {}
        this.viewDetail.tableData = res.data?.historyVoList || []
      })
    },
    // 同步数据
    handleSyncRow() {
      const params = {
        userId: this.userId
      }
      api.syncthirdscenes(params).then(res => {
        if (res.code === 200) {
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
        if (type === 'tag') return this.updateTagInfo()
      }
    },
    addRow() {
      const formData = {
        createName: this.userName,
        create: this.userId,
        ...this.addRowData
      }
      api.addscene(formData).then(res => {
        if (res.code === 200) {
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
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogVisible = false
          this.handleReset()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    handleSelectChange(val, prop) {
      const selectField = this.addRowFields.find(v => v.prop === prop)
      if (selectField) {
        const selectOption = selectField.options.find(o => o.id === val)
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
    },
    updateoOnOffStatus(row) {
      const handleName = row.onOffStatus == 1 ? '下架' : '上架'
      this.$open('提示', `是否进行${handleName}操作`, () => {
        api.onOrOffScene({
          id: row.id || '',
          onOrOff: row.onOffStatus == 1 ? 0 : 1 // 0：下架  1：上架
        }).then(res => {
          if (res.code === 200) {
            this.$message.success(res.msg)
            this.getTableList()
          } else {
            this.$message.error(res.msg)
          }
        })
      })
    },
    showTag(row) {
      console.log(row)
      this.dialogInfo.title = '标签管理'
      this.dialogInfo.type = 'tag'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '840px'
      this.dialogInfo.dialogTop = '8vh'
      this.dialogInfo.dialogVisible = true
      this.dialogInfo.loading = true
      this.tagInfo.list = []
      this.tagInfo.difficulty = ''
      this.tagInfo.sceneId = row.id
      this.tagInfo.sceneName = row.name
      this.indeterminate = null
      this.checkAll = false
      api.sceneLabel({ id: row.id }).then(res => {
        if (res.code === 200) {
          this.tagInfo.list = res?.data?.labelId || []
          this.tagInfo.difficulty = res?.data?.difficulty || ''
          this.indeterminate = this.tagInfo.list.length > 0 && this.tagInfo.list.length < this.allTagList.length
          this.checkAll = this.tagInfo.list.length === this.allTagList.length
        }
      }).finally(() => {
        this.dialogInfo.loading = false
      })
    },
    changeCheckAll(val) {
      console.log(val, this.allTagList)
      this.tagInfo.list = val ? this.allTagList.map(v => v.id || '') : []
      this.indeterminate = false
    },
    handleItemChange(value) {
      this.indeterminate = value.length > 0 && value.length < this.allTagList.length
      this.checkAll = value.length === this.allTagList.length
    },
    updateTagInfo() {
      api.updateSceneLabel({
        list: this.tagInfo.list,
        difficulty: this.tagInfo.difficulty,
        sceneId: this.tagInfo.sceneId
      })
        .then(res => {
          if (res.code === 200) {
            this.$message.success(res.msg)
            this.dialogInfo.dialogVisible = false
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
    padding: 8px;
    .sx-experiment-header {
      margin-bottom: 8px;
      ::v-deep .el-radio-button__inner {
        padding: 8px 20px;
      }
    }
    ::v-deep .el-form-item {
      margin-bottom: 8px;
    }
    .table-info {
        position: relative;
        height: calc(100% - 80px);
        .table-header-btn {
            position: absolute;
            right: 0;
            top: -48px;
        }
        .button-group {
            ::v-deep .el-button {
                padding: 0 4px;
            }
        }
        .on-text-color {
            color: #09B28E;
        }
        .off-text-color {
            color: #F56C6C;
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
.form-info {
    ::v-deep .el-form-item {
      margin-bottom: 22px;
    }
    .table-title {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 8px;
    }
    .tag-item {
        margin-bottom: 24px;
        .tag-item-label {
            font-weight: bold;
            white-space: nowrap;
        }
        .tag-item-title {
            margin-bottom: 12px;
            margin-right: 36px;
        }
        .tag-item-content {
            border: 1px solid rgb(228, 228, 228);
            flex: 1;
            padding: 16px;
            min-height: 100px;
            max-height: 200px;
            overflow: auto;
            ::v-deep .el-checkbox {
                margin-bottom: 16px;
            }
            .num{
                color: #09b28e;
            }
        }
    }
    .tag-item-flex {
        display: flex;
        align-items: baseline;
    }
}
::v-deep .el-dialog__body {
  padding: 8px 20px;
}
//在全局设置 解决radio组件控制台报错误问题
::v-deep input[aria-hidden=true]{
    display: none !important;
}
</style>
