<template>
  <el-dialog title="新建账号" :visible.sync="dialogStatus" width="30%">
    <el-form ref="form" :model="form" :rules="rules" label-width="90px">
      <el-form-item label="账号名称" prop="userName">
        <el-input v-model="form.userName" />
      </el-form-item>
      <el-form-item label="登录账号" prop="phone">
        <el-input v-model="form.phone" />
      </el-form-item>
      <el-form-item label="操作时间">
        <el-date-picker
          v-model="opTime"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptions"
          @change="changeTime(opTime)"
        />
      </el-form-item>
      <el-form-item label="群组">
        <el-select
          v-model="form.userGroupId"
          placeholder="请选择"
          disabled
          @change="handleChange"
        >
          <el-option
            v-for="item in options"
            :key="item.id"
            :label="item.groupName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="角色" prop="roleId">
        <el-select
          v-model="form.roleId"
          placeholder="请选择"
          @change="handleChange"
        >
          <el-option
            v-for="item in roleList"
            :key="item.id"
            :label="item.roleName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="登录密码" prop="password">
        <el-input v-model="form.password" show-password />
      </el-form-item>
    </el-form>
    <span
      slot="footer"
      class="dialog-footer

    "
    >
      <el-button type="primary" plain @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('form')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { parseTime } from '@/utils/index.js'
import { Encrypt } from '@/utils/crypto'
import api from '@/api/group'
export default {
  props: {
    dialogStatus: {
      type: Boolean
    },
    options: {
      type: Array
    },
    roleList: {
      type: Array
    },
    currentGroup: {
      type: Object
    }
  },
  // computed: {
  //   // 格式化时间
  //   formatDate() {
  //     return (date) => {
  //       return parseTime(date)
  //     }
  //   },
  // },
  data() {
    var validatePass1 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入新密码'))
      } else {
        callback()
      }
    }
    return {
      dialogVisible: false,
      opTime: [],
      form: {
        userName: null, // 用户名
        effectTime: null, // 生效时间
        expireTime: null, // 失效时间
        userGroupId: null, // 用户组织
        roleId: null, // 用户角色
        phone: null,
        password: null
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      },
      rules: {
        userName: [
          { required: true, message: '请输入账号名称', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入登录账号', trigger: 'blur' }
        ],
        roleId: [{ required: true, message: '请选择角色', trigger: 'change' }],

        password: [
          { required: true, message: '请输入登录密码', trigger: 'blur' },
          {
            pattern: /^(?=.*[A-Z])(?=.*([\W]|_)).{8,20}$/,
            message: '密码长度8-20位(至少1位大写字母，1位特殊字符)',
            trigger: 'blur'
          },
          {
            validator: validatePass1,
            trigger: 'blur'
          }
        ]
      }
    }
  },
  mounted() {
    this.form.userGroupId = this.currentGroup.id
  },
  methods: {
    handleChange() {},
    closeDialog() {
      this.$emit('closeDialog')
    },
    resetList() {
      this.$emit('resetList')
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addGroupUser()
        } else {
          return false
        }
      })
    },
    // 新增群组下的用户
    async addGroupUser() {
      const params = this.form
      params.password = Encrypt(params.password)
      const { msg, code } = await api.addUserAccount(
        this.form.userGroupId,
        params
      )
      if (code === 200) {
        this.closeDialog()
        this.resetList()
        this.$message.success(msg)
      } else {
        this.$message.error(msg)
      }
    },
    // 选择时间
    changeTime(opTime) {
      this.form.effectTime = opTime[0]
      this.form.expireTime = opTime[1]
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-input,
::v-deep .el-select,
::v-deep .el-date-editor {
  width: 100% !important;
}
</style>
