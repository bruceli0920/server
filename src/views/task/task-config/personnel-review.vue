<template>
  <div v-loading="pageLoading" class="container">
    <div class="personnel-review">
      <basic-info
        :data="basicData"
        :fields="basicDataFields"
        title="活动基本信息"
      >
        <template #taskTime>
          {{ formatTimee(basicData.startTime) || "--" }} 至
          {{ formatTimee(basicData.endTime) || "--" }}
        </template>

        <template #expirationTime>
          {{ formatTimee(basicData.registrationStartTime) || "--" }} 至
          {{ formatTimee(basicData.expirationTime) || "--" }}
        </template>
        <template #createTime>
          {{ formatTimee(basicData.createTime) || "--" }}
        </template>
        <template #auditorTime>
          {{ formatTimee(basicData.auditorTime) || "--" }}
        </template>
      </basic-info>
      <div class="personnel-review-content">
        <div class="table-header">
          <div class="table-title">人员审批</div>
          <div class="button-group">
            <el-button type="primary" @click="handleAdd(0)">新增人员</el-button>
            <el-button type="primary" @click="handleBatchAdd">批量导入</el-button>
            <!-- <el-button type="primary" @click="handleAdd(1)">新增评委</el-button> -->
            <div class="button-line" />
            <el-button type="primary" @click="handleReview">审批</el-button>
            <el-button type="primary" @click="handleBatchRevoke">撤销</el-button>
            <el-button type="primary" @click="handleDelete">删除</el-button>
            <div class="button-line" />
            <el-button type="primary" @click="createExamNumber">生成考号</el-button>
            <el-button type="primary" @click="handleExport">导出人员</el-button>
          </div>
        </div>
        <ex-table
          ref="multipleTable"
          :display-paping="false"
          row-type="multiple"
          :dispaly-row-number="true"
          :column-config="columnConfig"
          :table-fileds="tableFileds"
          :data="tableData"
          height="100%"
          @selection-change="handleSelectChange"
        >
          <template #isJudge="scoped">
            {{ scoped.row.isJudge && scoped.row.isJudge == 1 ? '是' : '否' }}
          </template>
          <template #btnSlot="scoped">
            <el-button
              v-if="scoped.row.userStatus && scoped.row.userStatus === 9"
              type="text"
              @click="handleUpdate(scoped)"
            >修改</el-button>
            <template v-else>
              <el-button
                type="text"
                @click="handleRevoke(scoped)"
              >撤销</el-button>
              <el-button
                type="text"
                @click="handleReject(scoped)"
              >删除</el-button>
            </template>
          </template>
        </ex-table>
        <!-- <div class="table-footer">
          <el-button type="primary" @click="handleReview">审批</el-button>
        </div> -->
      </div>
    </div>
    <el-dialog
      v-if="dialogInfo.dialogFormVisible"
      :title="dialogInfo.title"
      :visible.sync="dialogInfo.dialogFormVisible"
      :width="dialogInfo.dialogWidth"
    >
      <!-- 新增人员 -->
      <ex-form
        v-if="dialogInfo.type === 'add' || dialogInfo.type === 'update'"
        ref="systemForm"
        :fields="searchFields"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        :rules="rules"
      >
        <template #userName="{ data }">
          <el-form-item
            :prop="data.prop"
            :label="data.label"
            :label-width="data.labelWidth || '100px'"
          >
            <el-autocomplete
              v-model="searchData.userName"
              :fetch-suggestions="querySearchUser"
              @select="handleAutocompleteSelect"
              @change="handleAutocompleteChange"
            />
          </el-form-item>
        </template>
      </ex-form>
      <!-- 批量导入人员 -->
      <div v-else-if="dialogInfo.type === 'batchAdd'" class="batch-add">
        <div class="batch-add-content">
          <div class="batch-upload-label">批量上传：</div>
          <el-upload
            ref="batchUpload"
            accept=""
            class="batch-upload"
            name="file"
            :show-file-list="true"
            :auto-upload="false"
            :action="uploadUrl"
            multiple
            :headers="myHeaders"
            :limit="1"
            :data="{ fileTypeId: 2 }"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
          >
            <!-- <el-button size="small" type="text">+</el-button> -->
            <div v-if="displayAddFileBtn" class="batch-upload-btn">+</div>
            <!-- <span class="explain">仅可上传一个文件，鼠标悬停可删除并重新上传。</span> -->
          </el-upload>
        </div>
        <el-button type="text" @click="handleDownload">下载模板</el-button>
      </div>
      <div v-else-if="dialogInfo.type === 'revoke' || dialogInfo.type === 'batchRevoke'">确认撤销所选人员？</div>
      <div v-else>确认删除所选人员？</div>
      <div slot="footer" class="dialog-footer">
        <el-button
          @click="dialogInfo.dialogFormVisible = false"
        >取 消</el-button>
        <el-button type="primary" @click="handleCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { formatTimee } from '@/utils/index'
import BasicInfo from './components/basic-info.vue'
import api from '@/api/topic'
import {
  addTrainessApi, // 新增实训人员
  addJudeApi, // 新增评委
  updateTrainessApi
  // queryCompanyCode
} from '@/api/home'
import { queryUnitListApi } from '@/api/task/index.js'
import { puclicDownloadExcel } from '@/api/public'
import {
  activityPersonnelTemplate,
  batchAddActivityPersonnel,
  selectTraineesFormUser,
  activityPersonnelExport,
  generateApi
} from '@/api/task'
import { encrypt } from '@/utils/sm4' // sm4加密
// import _ from 'lodash'

const validatePhone = (rule, value, callback) => {
  const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/g
  if (!!value && !phoneReg.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  } else {
    callback()
  }
}

export default {
  name: 'PersonnelConfig',
  components: {
    BasicInfo
  },
  data() {
    return {
      formatTimee,
      basicData: {},
      basicDataFields: [
        { prop: 'trainingName', label: '活动名称' },
        { prop: 'taskTime', label: '活动时间', slotName: 'taskTime' },
        {
          prop: 'expirationTime',
          label: '报名时间',
          slotName: 'expirationTime'
        },
        { prop: 'trainingUnitName', label: '组织单位' },
        { prop: 'createName', label: '组织人' },
        { prop: 'createTime', label: '创建时间', slotName: 'createTime' },
        { prop: 'approveUnitName', label: '审批单位' },
        { prop: 'auditor', label: '审批人' },
        { prop: 'auditorTime', label: '审批时间', slotName: 'auditorTime' },
        { prop: 'describes', label: '活动介绍' }
        // { prop: "mmmmm", label: "有无风采" },
      ],
      tableFileds: [
        // { prop: 'id', label: 'ID', columnConfig: {}},
        { prop: 'userUnit', label: '单位名称', columnConfig: { minWidth: '300' }},
        { prop: 'userName', label: '姓名', columnConfig: { width: '200' }},
        { prop: 'account', label: '账号', columnConfig: { width: '240' }},
        { prop: 'examNumber', label: '考号', columnConfig: { width: '260' }},
        { prop: 'userPhone', label: '手机号码', columnConfig: { width: '200' }},
        // { prop: 'isJudge', label: '是否评委', columnConfig: { width: '140' }, slotName: 'isJudge' },
        { prop: 'userStatusName', label: '审批状态', columnConfig: { width: '140' }},
        {
          prop: '',
          label: '操作',
          columnConfig: { width: '170px', fixed: 'right' },
          align: 'left',
          slotName: 'btnSlot'
        }
      ],
      columnConfig: {
        minWidth: '180'
      },
      tableData: [
        // {id: 1, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 2, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 3, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 4, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 5, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 6, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 7, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 8, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 9, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 10, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 11, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 12, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 13, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 14, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 15, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'},
        // {id: 16, trainingUnitName: 'yyyyy', name: '张三', phone: '19999999999'}
      ],
      selectionData: [],

      searchFields: [
        {
          prop: 'userUnitId',
          label: '单位',
          minWidth: '220',
          type: 'select',
          options: [],
          config: { filterable: true },
          eventConfig: { change: this.userUnitChange }
        },
        {
          prop: 'userName',
          label: '姓名',
          minWidth: '180',
          type: 'input',
          slotName: 'userName',
          config: {} // fetchSuggestions: _.debounce(this.querySearchUser, 500)
        },
        // {
        //   prop: 'isJudge',
        //   label: '是否评委',
        //   minWidth: '180',
        //   type: 'switch',
        //   config: { activeColor: '#13ce66', inactiveColor: '#dcdfe6', activeText: '是', inactiveText: '否', activeValue: 1, inactiveValue: 0}
        // },
        {
          prop: 'account',
          label: '账号',
          minWidth: '180',
          type: 'input',
          config: { maxlength: 25, readonly: false }
        },
        {
          prop: 'userPhone',
          label: '手机号',
          minWidth: '180',
          type: 'input',
          config: { maxlength: 11, readonly: false }
        }
      ],
      searchData: {
        userUnitId: '',
        userPhone: '',
        account: '',
        userName: '',
        isJudge: 0
        // userId: '',
        // userUnit: '',
      },
      rules: {
        userUnitId: [
          { required: true, message: '请选择单位', trigger: 'change' }
        ],
        userName: [
          {
            required: true,
            message: '请填写姓名',
            trigger: ['change', 'blur']
          }
        ],
        account: [
          { required: true, message: '请填写账号', trigger: 'input' }
          // { validator: validatePhone, trigger: ["blur"] },
        ],
        userPhone: [
          // { required: true, message: "请填写手机号码", trigger: "input" },
          { validator: validatePhone, trigger: ['blur', 'change'] }
        ]
      },
      dialogInfo: {
        dialogFormVisible: false,
        title: '发布确认',
        dialogType: 'add',
        dialogWidth: '50%'
      },
      info: {
        auditor: null,
        traineesList: null,
        trainingId: null
      },
      uploadUrl: '',
      myHeaders: null,
      filePactList: [],
      pageLoading: false,
      selectUnitUserList: [] // 当前选中单位下的可选人员列表
    }
  },
  computed: {
    ...mapGetters(['userName']),
    displayAddFileBtn() {
      return !this.filePactList.length
    }
  },
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal
      },
      immediate: true
    }
  },
  mounted() {
    this.getCompanyList()
    this.initData()
  },
  methods: {
    initData() {
      this.pageLoading = true
      this.trainingId = this.$route.query?.trainingId || ''
      this.info.trainingId = this.trainingId
      api.trainingconfigdetails(this.trainingId, 2).then((res) => {
        this.basicData = res.data
        this.tableData = res.data?.userList || []
        // this.info.traineesList = this.tableData.map((v) => v.id).join(",");
      }).finally(() => {
        this.pageLoading = false
      })
    },
    getCompanyList() {
      queryUnitListApi().then((res) => {
        this.searchFields[0].options = (res.data || []).map((v) => {
          return { ...v, value: v.unitCode, label: v.unitName }
        })
      })
    },
    // setTaskTime(basicData) {
    //   return `${formatTimee(basicData.startTime) || "--"} 至 ${basicData.endTime || "--"}`;
    // },
    handleSelectChange(selection) {
      this.selectionData = selection
    },
    // 新增人员
    handleAdd(type) {
      this.dialogInfo.type = 'add'
      this.dialogInfo.title = type === 1 ? '新增评委' : '新增人员'
      this.dialogInfo.dialogWidth = '35%'
      this.searchData = {
        userUnitId: '',
        userPhone: '',
        account: '',
        userName: '',
        isJudge: type // 0-新增人员 1 新增评委
      }
      this.searchFields.forEach((v) => {
        this.$set(v.config, 'readonly', false)
      })
      this.rules.userPhone = [{ validator: validatePhone, trigger: ['blur', 'change'] }]
      this.dialogInfo.dialogFormVisible = true
    },
    handleUpdate(scoped) {
      this.dialogInfo.type = 'update'
      this.dialogInfo.title = '修改人员'
      this.dialogInfo.dialogWidth = '35%'
      this.dialogInfo.data = scoped.row
      this.searchData = {
        userUnitId: scoped.row?.userUnitId,
        userPhone: scoped.row?.userPhone,
        account: scoped.row?.account,
        userName: scoped.row?.userName,
        isJudge: scoped.row?.isJudge || 0
      }
      this.searchFields.forEach((v) => {
        if (v.prop === 'userPhone' || v.prop === 'account') {
          this.$set(v.config, 'readonly', true)
        } else {
          this.$set(v.config, 'readonly', false)
        }
      })
      this.rules.userPhone = []
      this.dialogInfo.dialogFormVisible = true
    },
    handleBatchAdd() {
      this.dialogInfo.type = 'batchAdd'
      this.dialogInfo.title = '批量导入人员'
      this.dialogInfo.dialogWidth = '35%'
      this.filePactList = []
      this.dialogInfo.dialogFormVisible = true
    },
    handleReject(scoped) {
      this.dialogInfo.data = scoped.row
      this.dialogInfo.type = 'reject'
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.dialogWidth = '25%'
      this.dialogInfo.dialogFormVisible = true
    },
    handleRevoke(scoped) {
      this.dialogInfo.data = scoped.row
      this.dialogInfo.type = 'revoke'
      this.dialogInfo.title = '确认撤销'
      this.dialogInfo.dialogWidth = '25%'
      this.dialogInfo.dialogFormVisible = true
    },
    handleBatchRevoke() {
      if (!this.selectionData.length) { return this.$message.warning('请选择需要撤销的人员') }
      this.dialogInfo.type = 'batchRevoke'
      this.dialogInfo.title = '确认撤销'
      this.dialogInfo.dialogWidth = '25%'
      this.dialogInfo.dialogFormVisible = true
    },
    // 删除人员
    handleDelete() {
      if (!this.selectionData.length) { return this.$message.warning('请选择需要删除的人员') }
      this.dialogInfo.type = 'delete'
      this.dialogInfo.title = '确认删除'
      this.dialogInfo.dialogWidth = '25%'
      this.dialogInfo.dialogFormVisible = true
    },
    handleCommit() {
      if (this.dialogInfo.type === 'add') return this.addRow()
      if (this.dialogInfo.type === 'delete') return this.deleteRow()
      if (this.dialogInfo.type === 'update') return this.updateRow()
      if (this.dialogInfo.type === 'batchAdd') return this.batchAddRow()
      if (this.dialogInfo.type === 'reject') return this.rejectRow()
      if (this.dialogInfo.type === 'revoke') return this.revokeRow()
      if (this.dialogInfo.type === 'batchRevoke') return this.batchRevokeRow()
    },
    addRow() {
      const refNode = this.$refs?.systemForm?.getRef()
      refNode &&
        refNode.validate((val) => {
          if (val) {
            this.dialogInfo.dialogFormVisible = false
            const trainingId = this.trainingId || ''
            const userUnitObj = this.searchFields[0].options.find(
              (v) => v.value === this.searchData.userUnitId
            )
            const params = {
              ...this.searchData,
              trainingId,
              userId: '',
              userUnit: userUnitObj?.label || ''
            }
            // 如果手机号码是可编辑的 需要加密处理
            const phoneField = this.searchFields.find(v => v.prop === 'userPhone')
            if (phoneField && phoneField.config && !phoneField.config.readonly) {
              if (params.userPhone) {
                params.userPhone = encrypt(params.userPhone)
              }
            }
            const addFun = this.searchData.isJudge === 1 ? addJudeApi : addTrainessApi
            addFun(params).then((res) => {
              if (res.code === 200) {
                this.$message.success(res.msg)
                this.initData()
              } else {
                this.$message.error(res.msg)
              }
            })
          }
        })
    },
    // 批量删除
    deleteRow() {
      const userIds = []
      this.selectionData?.forEach((item) => {
        userIds.push(item.id)
      })
      api.deleteTrainees({ trainingId: this.trainingId, ids: userIds.join(',') }).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogFormVisible = false
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 删除
    rejectRow() {
      const userIds = [this.dialogInfo.data.id]
      api.deleteTrainees({ trainingId: this.trainingId, ids: userIds.join(',') }).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogFormVisible = false
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 撤销
    revokeRow() {
      const userIds = [this.dialogInfo.data.id]
      api.revokeTrainees({ trainingId: this.trainingId, ids: userIds.join(',') }).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogFormVisible = false
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    updateRow() {
      const refNode = this.$refs?.systemForm?.getRef()
      refNode &&
        refNode.validate((val) => {
          if (val) {
            this.dialogInfo.dialogFormVisible = false
            const trainingId = this.trainingId || ''
            const userUnitObj = this.searchFields[0].options.find(
              (v) => v.value === this.searchData.userUnitId
            )
            const params = {
              ...this.searchData,
              trainingId,
              userId: this.dialogInfo.data?.userId || '',
              userUnit: userUnitObj?.label || ''
            }
            // 如果手机号码是可编辑的 需要加密处理
            const phoneField = this.searchFields.find(v => v.prop === 'userPhone')
            if (phoneField && phoneField.config && !phoneField.config.readonly) {
              params.userPhone = encrypt(params.userPhone)
            }
            updateTrainessApi(params).then((res) => {
              if (res.code === 200) {
                this.$message.success(res.msg)
                this.initData()
              } else {
                this.$message.error(res.msg)
              }
            })
          }
        })
    },
    // 批量导入人员
    batchAddRow() {
      const fileParams = new FormData()
      fileParams.append('trainingId', this.trainingId || '')
      this.filePactList.forEach((item) => {
        fileParams.append('file', item.raw)
      })
      batchAddActivityPersonnel(fileParams).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogFormVisible = false
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 审批
    handleReview() {
      if (!this.selectionData.length) {
        return this.$message.warning('请选择人员')
      }
      if (!this.selectionData.every((v) => v.account)) {
        return this.$message.warning(
          '选择人员有的账号未填写，请先把账号填写完整！'
        )
      }

      // else {
      //   const userPhoneisAll = this.selectionData.every((v) => v.userPhone);
      //   console.log(userPhoneisAll);
      //   return;
      // }
      this.info.auditor = this.userName
      this.info.traineesList = this.selectionData.map((v) => v.id).join(',')
      api.approveTraineesList(this.info).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.initData()
          //  this.$router.go(-1)
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 导出人员
    handleExport() {
      activityPersonnelExport({ trainingId: this.trainingId || '' }).then(
        (res) => {
          const { data, fileName } = res
          if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
          puclicDownloadExcel(data, fileName)
        }
      )
    },
    // 下载模板
    handleDownload() {
      activityPersonnelTemplate({ trainingId: this.$route.query?.trainingId || '' }).then((res) => {
        const { data, fileName } = res
        if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
        puclicDownloadExcel(data, fileName)
      })
    },
    handleFileChange(file, fileList) {
      this.filePactList = fileList
    },
    handleFileRemove(file, fileList) {
      this.filePactList = fileList
    },
    querySearchUser(queryString, cb) {
      const resultsData = this.selectUnitUserList.map((v) => {
        return { ...v, value: v.userName }
      })
      const results = resultsData.filter(
        (v) => v.value.indexOf(queryString) !== -1
      )
      cb(results)
    },
    handleAutocompleteSelect(data) {
      this.searchData.userPhone = data.phone || ''
      this.searchData.account = data.account || ''
      this.searchFields.forEach((v) => {
        if (v.prop === 'userPhone' || v.prop === 'account') {
          this.$set(v.config, 'readonly', true)
          this.$refs.systemForm?.clearValidate(v.prop)
        } else {
          this.$set(v.config, 'readonly', false)
        }
      })
      this.rules.userPhone = []
    },
    userUnitChange(val) {
      selectTraineesFormUser({ unitId: val, name: '', isJudge: this.searchData?.isJudge || 0 }).then((res) => {
        if (res.code === 200) {
          this.selectUnitUserList = res.data || []
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 创建考号
    createExamNumber() {
      if (!this.selectionData.length) {
        return this.$message.warning('请选择人员')
      }
      const selectUser = this.selectionData.filter(v => v.userStatus === 0)
      if (this.selectionData.length > selectUser.length) {
        return this.$message.warning('请选择审批通过的人员')
      }
      const userIdList = selectUser.map(v => v.userId || '')
      const data = {
        trainingId: this.$route.query?.trainingId || '',
        userIdList
      }
      generateApi(data).then(res => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    handleAutocompleteChange(value) {
      console.log(value)
      this.searchData.userPhone = ''
      this.searchData.account = ''
      this.searchFields.forEach((v) => {
        this.$set(v.config, 'readonly', false)
      })
      this.rules.userPhone = [{ validator: validatePhone, trigger: ['blur', 'change'] }]
    },
    // 批量撤销
    batchRevokeRow() {
      const userIds = []
      this.selectionData?.forEach((item) => {
        userIds.push(item.id)
      })
      api.revokeTrainees({ trainingId: this.trainingId, ids: userIds.join(',') }).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.dialogInfo.dialogFormVisible = false
          this.initData()
        } else {
          this.$message.error(res.msg)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
  padding: 0 24px;
  overflow: hidden;
}
.personnel-review {
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  .personnel-review-content {
    border-top: 1px solid #666666;
    flex: 1;
    ::v-deep .ex-table {
      height: calc(100% - 80px);
    }
    ::v-deep .el-table {
      max-height: none !important;
    }
    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      margin-bottom: 16px;
      .button-group {
        display: flex;
        align-items: center;
      }
      .table-title {
        height: 36px;
        line-height: 36px;
        font-size: 18px;
        font-weight: bolder;
      }
      .button-line {
        width: 4px;
        height: 24px;
        background-color: #09b28e;
        margin: 0 8px;
        border-radius: 4px;
      }
    }
    .table-footer {
      text-align: center;
      margin: 16px 0;
    }
  }
}
.batch-add {
  .batch-add-content {
    display: flex;
    align-content: center;
    padding: 0 20px;
    .batch-upload-label {
      display: flex;
      align-items: center;
    }
    .batch-upload-btn {
      border: 1px dashed #dedede;
      width: 35px;
      height: 35px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 18px;
      color: #d9d9d9;
      &:hover {
        color: #09b28e;
        border-color: #09b28e;
      }
    }
    .batch-upload {
      display: flex;
      align-items: center;
      ::v-deep .el-upload-list__item:first-child {
        margin-bottom: 5px;
        margin-top: 5px;
      }
    }
  }
}
</style>
