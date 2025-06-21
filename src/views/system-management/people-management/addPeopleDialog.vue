<template>
  <el-dialog
    :title="title[titleData]"
    :visible.sync="dialogVisible"
    width="35%"
    :before-close="closeDialog"
  >
    <el-form
      ref="ruleForm"
      :model="form"
      :rules="rules"
      label-width="100px"
      label-position="left"
    >
      <el-form-item label="所在单位:" prop="userOrgId">
        <el-select
          v-model="form.userOrgId"
          :disabled="titleData == 1 || nowRoleId == 14"
          placeholder="请选择"
          :popper-append-to-body="false"
          :filterable="true"
          @change="handleChangeUserOrg"
        >
          <el-option
            v-for="item in unitList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="角色:" prop="roleId">
        <el-select
          v-model="form.roleId"
          multiple
          :disabled="titleData == 2"
          placeholder="请选择"
          :popper-append-to-body="false"
        >
          <el-option
            v-for="it in roleList"
            :key="it.value"
            :label="it.label"
            :value="it.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="人员姓名:" prop="userName" class="item">
        <el-input v-model="form.userName" />
      </el-form-item>
      <el-form-item label="手机号:" class="item" prop="phone">
        <el-input v-model="form.phone" :disabled="titleData == 1" maxlength="11" />
      </el-form-item>
      <el-form-item label="账号:" prop="account" class="item">
        <el-input v-model="form.account" :disabled="titleData == 1" />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
    <div>
      <el-button
        v-if="titleData == 1"
        type="success"
        size="mini"
        :disabled="isDisabled"
        @click="reset"
      >重置为初始密码</el-button>
    </div>
  </el-dialog>
</template>

<script>
import api from '@/api/peopleManage'
import { mapGetters } from 'vuex'
import { Message } from 'element-ui'
import {
  queryUnitListApi
} from '@/api/task/index.js'
import { encrypt } from '@/utils/sm4' // sm4加密

const validatePhone = (rule, value, callback) => {
  const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/g
  if (!!value && !phoneReg.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  } else {
    callback()
  }
}
export default {
  // props: ['detailInfo', 'dialogVisible', 'titleData'],
  props: {
    detailInfo: {
      type: Object,
      default: () => {}
    },
    dialogVisible: {
      type: Boolean,
      default: false
    },
    titleData: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      unitList: [],
      roleList: [],
      isDisabled: false,
      title: ['新增人员', '修改人员信息'],
      form: {
        userOrgId: '',
        userOrgName: '',
        account: '',
        phone: '',
        userName: '',
        roleId: []
      },
      rules: {
        phone: [
          // { required: true, message: '请填写手机号码', trigger: 'input' },
          { validator: validatePhone, trigger: ['blur', 'change'] }
        ],
        userName: [
          { required: true, message: '请输入人员姓名', trigger: 'blur' }
        ],
        account: [
          { required: true, message: '请输入账号', trigger: 'blur' }
        ],
        roleId: [{ required: true, message: '请选择角色', trigger: 'change' }],
        userOrgId: [
          { required: true, message: '请选择所在单位', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['nowRoleId', 'userOrgId'])
  },
  async mounted() {
    await this.getSelectUsersUnit()
    await this.getSelectUsersRole()
    if (this.titleData === 1) {
      // 修改信息
      this.rules.phone = []
      this.echoData()
    }
    if (Number(this.nowRoleId) === 14) {
      this.form.userOrgId = Number(this.userOrgId)
    }
  },
  methods: {
    // 查询所有单位
    async getSelectUsersUnit() {
      const params = {
        roleId: this.nowRoleId || '', // 角色id
        unitId: this.nowRoleId == 13 ? '' : this.userOrgId // 公司code（平台管理员：unitId为空，查询所有 ；实训管理员：unitId必传）
      }
      // const { code, msg, data } = await api.selectUsersUnit(params)
      const { code, msg, data } = await queryUnitListApi(params)
      if (code === 200) {
        this.unitList = data?.map((v) => {
          return { value: Number(v.unitCode), label: v.unitName }
        })
      }
    },
    // 查询所有角色
    async getSelectUsersRole() {
      const params = {
        roleId: this.nowRoleId || '' // 角色id
      }
      const { code, msg, data } = await api.selectUsersRole(params)
      if (code === 200) {
        this.roleList = data.map((v) => {
          return { value: v.id, label: v.roleName }
        })
      } else {
        this.$message.error(msg)
      }
    },
    // 新增用户
    async addUser() {
      if (Number(this.nowRoleId) === 14) {
        this.form.userOrgName = this.unitList.find((v) => {
          return Number(v.value) === Number(this.form.userOrgId)
        })?.label
      }
      const prams = {
        ...this.form
      }
      if (prams.phone) {
        prams.phone = encrypt(prams.phone)
      }
      const { code, msg } = await api.addUser(prams)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog()
      } else {
        this.$message.error(msg)
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.detailInfo) {
        console.log(this.detailInfo)
        Object.keys(this.detailInfo).forEach((key) => {
          this.form[key] = this.detailInfo[key]
        })
        this.form.id = this.detailInfo.id
        this.form.roleId = this.detailInfo.roleList?.map((v) => v.id)
      }
    },
    confirm(formName) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          if (this.form.id) {
            this.updateUser()
          } else {
            this.addUser()
          }
        }
      })
    },

    // 修改群组
    async updateUser() {
      const params = {
        id: this.form?.id ?? '',
        roleId: (this.form?.roleId || []).filter(v => !!v),
        userName: this.form?.userName ?? '',
        account: this.form?.account ?? '',
        phone: this.form?.phone ?? '',
        userOrgId: this.form?.userOrgId ?? '',
        userOrgName: this.form?.userOrgName ?? ''
      }
      const { msg, code } = await api.updateUser(params)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog()
      } else {
        this.$message.error(msg)
      }
    },
    async reset() {
      const { code, msg, data } = await api.resetPwd({
        // phone: this.form.phone
        account: this.form.account
      })
      if (code === 200) {
        Message.success(msg)
        this.isDisabled = true
      } else {
        Message.warning(msg)
      }
    },
    handleChangeUserOrg(val) {
      this.form.userOrgId = val
      this.form.userOrgName = this.unitList.find((v) => {
        return v.value == val
      })?.label
    },
    // 关闭弹窗
    closeDialog() {
      this.$refs['ruleForm'].resetFields()
      this.isDisabled = false
      this.$emit('closeDialog', false)
    }
  }
}
</script>

<style lang="scss" scoped>
.title {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}
::v-deep .el-dialog__body {
  max-height: 600px;
  padding: 20px 30px;
  overflow: scroll;
}
.item {
  ::v-deep.el-input {
    width: 60% !important;
  }
}
::v-deep.el-select {
  width: 60% !important;
}
</style>

