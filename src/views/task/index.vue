<template>
  <div v-loading="pageLoading" class="myTask">
    <div class="search-form">
      <el-button
        size="mini"
        type="primary"
        @click="handleRowAdd"
      >新增活动</el-button>
    </div>
    <div class="table-info">
      <ex-table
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
        <!-- dayjs(row.startTime).format("YYYY-MM-DD HH:mm") -->
        <!-- <template #taskTime="rowInfo">
          <div>{{ setTaskTime(rowInfo) }}</div>
        </template> -->
        <template #auditorTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.auditorTime) }}
          </div>
        </template>
        <template #createTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.createTime) }}
          </div>
        </template>
        <template #taskTime="rowInfo">
          <div>{{ setTaskTime(rowInfo) }}</div>
        </template>
        <template #buttonSlot="rowInfo">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="handleRowDetail(rowInfo)"
            >查看</el-button>
            <template v-if="dispalyEditBtn(rowInfo)">
              <el-button
                size="mini"
                type="text"
                @click="handleRowEdit(rowInfo)"
              >修改</el-button>
              <el-button
                size="mini"
                type="text"
                @click="handleRowDelete(rowInfo)"
              >删除</el-button>
            </template>
          </div>
        </template>
      </ex-table>
    </div>
    <!-- 操作窗口 -->
    <el-dialog
      v-if="dialogInfo.dialogVisible"
      v-loading="dialogInfo.loading"
      :fullscreen="dialogInfo.fullscreen"
      :title="dialogInfo.title"
      :visible.sync="dialogInfo.dialogVisible"
      :width="dialogInfo.dialogWidth"
    >
      <template v-if="dialogInfo.type === 'delete'">
        <div>确认删除当前数据？</div>
        <div slot="footer">
          <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
          <el-button
            type="primary"
            @click="handleDeleteConfirm"
          >确 定</el-button>
        </div>
      </template>
      <template v-else>
        <div class="task-form">
          <ex-form
            ref="taskForm"
            class="form-content"
            :fields="rowFields"
            :model="rowData"
            label-suffix="："
            label-width="130px"
            :rules="rules"
          >
            <template #trainingContext="{ data }">
              <el-form-item
                :prop="data.prop"
                :label="data.label"
                :label-width="data.labelWidth || '130px'"
              >
                <editor-vue
                  ref="editorVue"
                  v-model="rowData.trainingContexts"
                  class="editor"
                  v-bind="data.config"
                />
              </el-form-item>
            </template>
          </ex-form>
        </div>
      </template>
      <div class="dialog-footer">
        <template v-if="dialogInfo.type === 'add'">
          <el-button
            type="primary"
            @click="handleConfirm('1')"
          >提交审批</el-button>
          <el-button
            type="primary"
            @click="handleConfirm('0')"
          >暂存草稿</el-button>
        </template>
        <template v-if="dialogInfo.type === 'update'">
          <el-button
            type="primary"
            @click="handleUpdateConfirm('1')"
          >提交审批</el-button>
          <el-button
            type="primary"
            @click="handleUpdateConfirm('0')"
          >暂存草稿</el-button>
        </template>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import _ from 'lodash'
import dayjs from 'dayjs'
import editorVue from '@/views/operation/list/editor.vue'
import {
  getTaskList,
  addTask,
  updateTask,
  deleteTask,
  queryUnitListApi,
  queryActivityByIdApi
} from '@/api/task/index.js'
import { mapGetters } from 'vuex'

const listingStatusOptions = [
  { value: '', label: '全部' },
  { value: '0', label: '暂存草稿' },
  { value: '1', label: '待审批' },
  { value: '2', label: '审批完成' },
  { value: '3', label: '已驳回' }
  // { value: "4", label: "人员审核" },
  // { value: "5", label: "人员配置" },
]
export default {
  name: 'Task',
  components: { editorVue },
  data() {
    return {
      searchFields: [
        {
          span: 5,
          prop: 'status',
          label: '审批状态',
          minWidth: '220',
          type: 'select',
          options: listingStatusOptions,
          config: { filterable: true }
        }
      ],
      searchData: {
        status: ''
      },
      tableFileds: [
        // { prop: 'id', label: 'ID', columnConfig: {} },
        { prop: 'trainingName', label: '活动名称', align: 'left', columnConfig: { minWidth: '300', headerAlign: 'center' }},
        { prop: 'statusName', label: '审批状态', columnConfig: {}},
        {
          prop: 'trainingUnitName',
          label: '组织单位',
          columnConfig: { width: '220' }
        },
        { prop: 'createName', label: '组织人', columnConfig: {}},
        {
          prop: 'createTime',
          label: '创建时间',
          columnConfig: { width: '220' },
          slotName: 'createTime'
        },
        { prop: 'auditor', label: '审批人', columnConfig: { width: '160' }},
        {
          prop: 'auditorTime',
          label: '审批时间',
          columnConfig: { width: '160' },
          slotName: 'auditorTime'
        },
        {
          prop: 'taskTime',
          label: '活动时间',
          slotName: 'taskTime',
          columnConfig: { width: '290' }
        }, // 包括开始结束时间

        {
          prop: '',
          label: '操作',
          slotName: 'buttonSlot',
          columnConfig: { minWidth: '180', fixed: 'right' }
        }
      ],
      columnConfig: {
        minWidth: '180'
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
        title: '新增实训活动',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null,
        fullscreen: true,
        loading: false
      },
      rowFields: [
        {
          span: 24,
          prop: 'trainingName',
          label: '活动标题',
          type: 'input',
          config: { type: 'textarea', autosize: { minRows: 2, maxRows: 8 }, maxlength: '500' }
        },
        {
          span: 24,
          prop: 'trainingUnitName',
          label: '活动创建单位',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'createName',
          label: '创建人姓名',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'unitCodeList',
          label: '活动参与单位',
          type: 'select',
          options: this.unitListOptions,
          config: { filterable: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'describes',
          label: '活动介绍',
          type: 'textarea',
          config: {}
        },
        {
          span: 24,
          prop: 'trainingContexts',
          label: '活动内容',
          slotName: 'trainingContext',
          config: {}
        },
        {
          span: 24,
          prop: 'registrationStartTime',
          label: '报名开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'expirationTime',
          label: '报名截止时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'startTime',
          label: '活动开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'endTime',
          label: '活动结束时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'isTopping',
          label: '活动置顶',
          type: 'switch',
          config: {
            activeValue: 1,
            activeText: '是',
            inactiveValue: 2,
            inactiveText: '否'
          }
        }
      ],
      rowData: {
        reject: '', // 驳回原因
        trainingName: '', // 活动名称
        // trainingUnitCode: '', // 活动创建单位
        trainingUnitName: '', // 活动创建单位
        unitCodeList: [], // 活动参与单位
        createName: '', // 活动创建人
        describes: '', // 活动介绍
        trainingContexts: '', // 活动内容
        registrationStartTime: '', // 活动报名开始时间
        expirationTime: '', // 活动报名截止时间
        startTime: '', // 活动开始时间
        endTime: '', // 活动结束时间
        // status: '1', // 状态 1-提交 2-保存草稿
        isTopping: '2' // 是否置顶 1-是 2否
      },
      rules: {
        trainingName: [
          { required: true, message: '请输入活动名称', trigger: 'blur' }
        ],
        startTime: [
          { required: true, message: '请选择活动开始时间', trigger: 'change' },
          { validator: this.checkStartTime, trigger: 'change' }
        ],
        endTime: [
          { required: true, message: '请选择活动结束时间', trigger: 'change' },
          { validator: this.checkEndTime, trigger: 'change' }
        ],
        unitCodeList: [
          { required: true, message: '请选择活动参与单位', trigger: 'blur' }
        ],
        registrationStartTime: [
          {
            required: true,
            message: '请选择报名务开始时间',
            trigger: 'change'
          },
          { validator: this.checkRegistrationStartTime, trigger: 'change' }
        ],
        expirationTime: [
          {
            required: true,
            message: '请选择报名务截止时间',
            trigger: 'change'
          },
          { validator: this.checkExpirationTime, trigger: 'change' }
        ]
      },
      unitListOptions: [],
      pageLoading: false
    }
  },
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  mounted() {
    this.initData()
  },
  methods: {
    initData() {
      this.getOptions()
      this.getTableList()
    },
    getOptions() {
      queryUnitListApi().then((res) => {
        this.unitListOptions = (res.data || []).map(v => {
          return { ...v, value: v.unitCode, label: v.unitName }
        })
      })
    },
    getTableList() {
      this.pageLoading = true
      const params = {
        flag: '1', // 我的实训活动页面标识 固定值
        roleId: this.nowRoleId || '',
        trainingUnitCode: this.userOrgId || '',
        pageNum: this.pageInfo.currentPage || 1,
        pageSize: this.pageInfo.pageSize || 10,
        ...this.searchData
      }
      getTaskList(params).then((res) => {
        if (res.code == 200) {
          this.tableData = res.data?.list || []
          this.total = res.data?.total || 0
        } else {
          this.$message.warning(res.msg)
        }
      }).finally(() => {
        this.pageLoading = false
      })
    },
    // 重置操作
    handleFormReset() {
      this.getTableList()
    },
    // 查询操作
    handleFormSearch() {
      this.getTableList()
    },
    handlePageChange() {
      this.getTableList()
    },
    handleRowAdd() {
      this.dialogInfo.title = '新增实训活动'
      this.dialogInfo.type = 'add'
      this.rowFields = [
        {
          span: 24,
          prop: 'trainingName',
          label: '活动标题',
          type: 'input',
          config: { type: 'textarea', autosize: { minRows: 3, maxRows: 8 }, maxlength: '500', showWordLimit: true }
        },
        {
          span: 24,
          prop: 'trainingUnitName',
          label: '活动单位',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'createName',
          label: '创建人姓名',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'unitCodeList',
          label: '活动参与单位',
          type: 'select',
          options: this.unitListOptions,
          config: { filterable: true, clearable: true, multiple: true, collapseTags: true }
        },
        {
          span: 24,
          prop: 'describes',
          label: '活动介绍',
          type: 'textarea',
          config: {}
        },
        {
          span: 24,
          prop: 'trainingContexts',
          label: '活动内容',
          slotName: 'trainingContext',
          config: {}
        },
        {
          span: 24,
          prop: 'registrationStartTime',
          label: '报名开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) },
            defaultTime: '09:00:00'
          }
        },
        {
          span: 24,
          prop: 'expirationTime',
          label: '报名截止时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) },
            defaultTime: '09:00:00'
          }
        },
        {
          span: 24,
          prop: 'startTime',
          label: '活动开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) },
            defaultTime: '09:00:00'
          }
        },
        {
          span: 24,
          prop: 'endTime',
          label: '活动结束时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) },
            defaultTime: '17:00:00'
          }
        },
        {
          span: 24,
          prop: 'isTopping',
          label: '活动置顶',
          type: 'switch',
          config: {
            activeValue: 1,
            activeText: '是',
            inactiveValue: 2,
            inactiveText: '否'
          }
        }
      ]
      this.dialogInfo.data = null
      for (const key in this.rowData) {
        if (key === 'unitCodeList') {
          this.rowData[key] = []
        } else {
          this.rowData[key] = ''
        }
      }
      this.setFormEdit()
      this.rowData.isTopping = '2' // 默认不置顶
      this.rowData.createName = this.userName
      this.rowData.trainingUnitName = this.userOrgName
      this.dialogInfo.dialogVisible = true
    },
    handleConfirm(type = '1') {
      const formNode = this.$refs?.taskForm?.getRef()
      formNode &&
        formNode.validate((valid) => {
          if (valid) {
            const params = _.cloneDeep(this.rowData)
            this.$set(params, 'status', type)
            this.$set(params, 'trainingUnitCode', this.userOrgId)
            delete params.trainingUnitName
            this.dialogInfo.loading = true
            addTask(params)
              .then((res) => {
                if (res.code === 200) {
                  this.dialogInfo.dialogVisible = false
                  this.$message.success(res.msg)
                  this.getTableList()
                } else {
                  this.$message.error(res.msg)
                }
              })
              .catch((err) => {
                console.error('err===', err)
              })
              .finally(() => {
                this.dialogInfo.loading = false
              })
          }
        })
    },
    handleUpdateConfirm(type = '1') {
      const formNode = this.$refs?.taskForm?.getRef()
      formNode &&
        formNode.validate((valid) => {
          if (valid) {
            const params = _.cloneDeep(this.rowData)
            this.$set(params, 'status', type)
            this.$set(
              params,
              'trainingUnitCode',
              this.dialogInfo?.data?.trainingUnitCode || ''
            )
            this.$set(params, 'id', this.dialogInfo?.data?.id || '')
            delete params.trainingUnitName
            this.dialogInfo.loading = true
            updateTask(params)
              .then((res) => {
                if (res.code === 200) {
                  this.dialogInfo.dialogVisible = false
                  this.$message.success(res.msg)
                  this.getTableList()
                } else {
                  this.$message.error(res.msg)
                }
              })
              .catch((err) => {
                console.error('err===', err)
              })
              .finally(() => {
                this.dialogInfo.loading = false
              })
          }
        })
    },
    // 确认删除
    handleDeleteConfirm() {
      const params = { id: this.dialogInfo?.data?.id || '' }
      this.dialogInfo.loading = true
      deleteTask(params)
        .then((res) => {
          if (res.code === 200) {
            this.dialogInfo.dialogVisible = false
            this.$message.success(res.msg)
            this.getTableList()
          } else {
            this.$message.error(res.msg)
          }
        })
        .catch((err) => {
          console.error('err===', err)
        })
        .finally(() => {
          this.dialogInfo.loading = false
        })
    },
    // 修改当前行
    handleRowEdit(rowInfo) {
      this.pageLoading = true
      const { row } = rowInfo
      this.dialogInfo.title = '修改活动'
      this.dialogInfo.type = 'update'
      this.rowFields = [
        {
          span: 24,
          prop: 'trainingName',
          label: '活动标题',
          type: 'input',
          config: { type: 'textarea', autosize: { minRows: 3, maxRows: 8 }, maxlength: '500', showWordLimit: true }
        },
        {
          span: 24,
          prop: 'trainingUnitName',
          label: '活动单位',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'createName',
          label: '创建人姓名',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'unitCodeList',
          label: '活动参与单位',
          type: 'select',
          options: this.unitListOptions,
          config: { filterable: true, clearable: true, multiple: true, collapseTags: true }
        },
        {
          span: 24,
          prop: 'describes',
          label: '活动介绍',
          type: 'textarea',
          config: {}
        },
        {
          span: 24,
          prop: 'trainingContexts',
          label: '活动内容',
          slotName: 'trainingContext',
          config: {}
        },
        {
          span: 24,
          prop: 'registrationStartTime',
          label: '报名开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'expirationTime',
          label: '报名截止时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'startTime',
          label: '活动开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'endTime',
          label: '活动结束时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'isTopping',
          label: '活动置顶',
          type: 'switch',
          config: {
            activeValue: 1,
            activeText: '是',
            inactiveValue: 2,
            inactiveText: '否'
          }
        }
      ]
      queryActivityByIdApi({ id: row.id }).then(res => {
        if (res.code === 200) {
          const trainingUnitObj = this.unitListOptions.find(v => v.value === res.data.trainingUnitCode)
          res.data.trainingUnitName = trainingUnitObj ? trainingUnitObj.label : ''
          this.dialogInfo.data = _.cloneDeep(res.data)
          for (const key in this.rowData) {
            const unitCodeList = (this.dialogInfo.data?.unitInformationList || []).map(v => v.unitCode)
            if (key === 'unitCodeList') {
              this.rowData[key] = unitCodeList
            } else {
              this.rowData[key] = this.dialogInfo.data[key]
            }
          }
          this.setFormEdit()
          this.dialogInfo.fullscreen = true
          this.dialogInfo.dialogVisible = true
        } else {
          this.$message.error(res.msg)
        }
      }).finally(() => {
        this.pageLoading = false
      })
    },
    // 查看当前活动详情
    async handleRowDetail(rowInfo) {
      this.pageLoading = true
      const { row } = rowInfo
      this.dialogInfo.title = '活动详情'
      this.dialogInfo.type = 'detail'
      this.rowFields = [
        {
          span: 24,
          prop: 'trainingName',
          label: '活动标题',
          type: 'input',
          config: {}
        },
        {
          span: 24,
          prop: 'trainingUnitName',
          label: '活动单位',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'createName',
          label: '创建人姓名',
          type: 'input',
          config: { readonly: true },
          disabled: true
        },
        {
          span: 24,
          prop: 'unitCodeList',
          label: '活动参与单位',
          type: 'select',
          options: this.unitListOptions,
          config: { filterable: true, clearable: true, multiple: true, collapseTags: true }
        },
        {
          span: 24,
          prop: 'describes',
          label: '活动介绍',
          type: 'textarea',
          config: {}
        },
        {
          span: 24,
          prop: 'trainingContexts',
          label: '活动内容',
          slotName: 'trainingContext',
          config: {}
        },
        {
          span: 24,
          prop: 'expirationTime',
          label: '报名截止时间',
          type: 'date',
          config: {
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'startTime',
          label: '活动开始时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'endTime',
          label: '活动结束时间',
          type: 'date',
          config: {
            type: 'datetime',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            format: 'yyyy-MM-dd HH:mm',
            pickerOptions: { disabledDate: (time) => this.setDisabled(time) }
          }
        },
        {
          span: 24,
          prop: 'isTopping',
          label: '活动置顶',
          type: 'switch',
          config: {
            activeValue: 1,
            activeText: '是',
            inactiveValue: 2,
            inactiveText: '否'
          }
        }
      ]
      if (row.status == 3 && this.rowFields[0].label !== '驳回原因') {
        this.rowFields.unshift({
          span: 24,
          prop: 'reject',
          label: '驳回原因',
          type: 'textarea',
          config: { autosize: { minRows: 2, maxRows: 8 }},
          disabled: true
        })
      }
      this.rowFields.forEach((ele) => {
        this.$set(ele, 'disabled', true)
        if (ele.prop === 'unitCodeList') {
          ele.config.collapseTags = false
          ele.options = this.unitListOptions
        }
      })
      queryActivityByIdApi({ id: row.id }).then(res => {
        if (res.code === 200) {
          const trainingUnitObj = this.unitListOptions.find(v => v.value === res.data.trainingUnitCode)
          res.data.trainingUnitName = trainingUnitObj ? trainingUnitObj.label : ''
          this.dialogInfo.data = _.cloneDeep(res.data)
          for (const key in this.rowData) {
            this.rowData[key] = this.dialogInfo.data[key]
          }
          const unitCodeList = (this.dialogInfo.data?.unitInformationList || []).map(v => v.unitCode)
          this.rowData.unitCodeList = unitCodeList
          this.setFormDetail()
          this.dialogInfo.fullscreen = true
          this.dialogInfo.dialogVisible = true
        } else {
          this.$message.error(res.msg)
        }
      }).finally(() => {
        this.pageLoading = false
      })
    },
    setFormEdit() {
      this.rowFields.forEach((v) => {
        if (v.prop === 'trainingUnitName' || v.prop === 'createName') {
          this.$set(v.config, 'readonly', true)
        } else {
          this.$set(v.config, 'readonly', false)
        }
      })
    },
    setFormDetail() {
      this.rowFields.forEach((v) => {
        this.$set(v.config, 'readonly', true)
      })
    },
    // 删除当前行
    handleRowDelete(rowInfo) {
      const { row } = rowInfo
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.type = 'delete'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '30%'
      this.dialogInfo.fullscreen = false
      this.dialogInfo.dialogVisible = true
    },
    formatTime(time) {
      const _time = time ? dayjs(time).format('YYYY-MM-DD HH:mm') : ''
      return _time
    },
    setTaskTime(rowInfo) {
      const { row } = rowInfo
      const startTime = row.startTime
        ? dayjs(row.startTime).format('YYYY-MM-DD HH:mm')
        : ''
      const endTime = row.endTime
        ? dayjs(row.endTime).format('YYYY-MM-DD HH:mm')
        : ''
      return `${startTime} 至 ${endTime}`
    },
    dispalyEditBtn(rowInfo) {
      const { row } = rowInfo
      return (
        row.status === 0 ||
        row.status === '0' ||
        row.status === '3' ||
        row.status === 3
      )
    },
    setDisabled(time) {
      const now = dayjs(new Date()).valueOf()
      const select = dayjs(time).valueOf()
      return now > select
    },
    checkExpirationTime(rule, value, callback) {
      // startTime: '', // 活动开始时间
      //   endTime: '', // 活动结束时间
      if (!this.rowData.endTime) callback()
      if (!value) return callback(new Error('请选择报名务截止时间'))
      const expirationTime = dayjs(value).valueOf()
      const endTime = dayjs(this.rowData.endTime).valueOf()
      if (expirationTime > endTime) {
        callback(new Error('报名截止时间必须早于活动结束时间'))
      } else {
        callback()
      }
    },
    checkStartTime(rule, value, callback) {
      if (!this.rowData.endTime) callback()
      if (!value) return callback(new Error('请选择活动开始时间'))
      const startTime = dayjs(value).valueOf()
      const endTime = dayjs(this.rowData.endTime).valueOf()
      if (startTime >= endTime) {
        callback(new Error('活动开始时间必须早于活动结束时间'))
      } else {
        callback()
      }
    },
    checkEndTime(rule, value, callback) {
      if (!this.rowData.startTime) callback()
      if (!value) return callback(new Error('请选择活动结束时间'))
      const endTime = dayjs(value).valueOf()
      const startTime = dayjs(this.rowData.startTime).valueOf()
      const formNode = this.$refs.taskForm.getRef()
      formNode && formNode.validateField('expirationTime')
      formNode && formNode.validateField('startTime')
      if (startTime > endTime) {
        callback(new Error('活动开始时间必须早于活动结束时间'))
      } else {
        callback()
      }
    },
    checkRegistrationStartTime(rule, value, callback) {
      if (!this.rowData.expirationTime) callback()
      if (!value) return callback(new Error('请选择报名开始时间'))
      const registrationStartTime = dayjs(value).valueOf()
      const expirationTime = dayjs(this.rowData.expirationTime).valueOf()
      if (expirationTime < registrationStartTime) {
        callback(new Error('报名开始时间必须早于报名截止时间'))
      } else {
        callback()
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.myTask {
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    // justify-content: space-between;
    justify-content: flex-end;
    margin-bottom: 8px;
    .form-content {
      flex: 1;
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
.dialog-footer {
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .el-dialog.is-fullscreen {
  overflow: hidden;
}
::v-deep .el-dialog__body {
  max-height: calc(100% - 60px);
  overflow: auto;
}
::v-deep .el-table th.el-table__cell {
  background-color: rgba(231, 240, 238, 0.3);
}
.task-form {
  padding: 0 12%;
}
.editor {
  z-index: 99;
  background-color: #ffffff;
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
::v-deep .el-select {
  width: 100%;
}
</style>

