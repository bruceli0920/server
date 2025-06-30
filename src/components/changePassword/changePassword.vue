<template>
  <el-dialog
    :title="changeInfo.changeType"
    :visible.sync="dialogVisible"
    width="30%"
    lock-scroll
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    append-to-body
  >
    <el-form
      ref="ruleForm"
      :model="ruleForm"
      :rules="rules"
      label-width="100px"
      class="demo-ruleForm"
    >
      <!-- <div v-if="callerType" class="line-box">
        <div class="line" />
        <div>{{ changeInfo.changeHint }}</div>
      </div> -->
      <!-- <div v-else class="hint-text">{{ changeInfo.changeHint }}</div> -->
      <div v-if="callerType">
        <div class="tips">为了保障您的账号安全，修改密码前请填写原密码</div>
        <el-form-item label="原密码" prop="oldPassword">
          <el-input
            v-model="ruleForm.oldPassword"
            placeholder="请输入原密码"
            :class="{'login-input-password': !passwordVisible && ruleForm.oldPassword}"
            maxlength="20"
            :type="passwordVisible ? 'text' : 'password'"
            @mouseenter.native="startTimer(1)"
            @mouseleave.native="cancelTimer(1)"
          >
            <i slot="suffix" @click="togglePasswordVisibility(1)">
              <img
                :src="
                  passwordVisible
                    ? require('../../assets/image/close-eye.png')
                    : require('../../assets/image/open-eye.png')
                "
                alt=""
              >
            </i>
          </el-input>
        </el-form-item>
      </div>
      <div v-else>
        <div class="tips">
          首次登录用户，为了您的账号安全，请先重置您的初始密码
        </div>
      </div>
      <el-form-item label="新密码" prop="newPassword">
        <el-input
          v-model="ruleForm.newPassword"
          placeholder="请输入新密码"
          :class="{'login-input-password': !passwordVisibleN && ruleForm.newPassword}"
          :type="passwordVisibleN ? 'text' : 'password'"
          maxlength="20"
          @mouseenter.native="startTimer(2)"
          @mouseleave.native="cancelTimer(2)"
          @input="removeSpaces"
        >
          <i
            slot="suffix"
            @click="togglePasswordVisibility(2)"
          ><img
            :src="
              passwordVisibleN
                ? require('../../assets/image/close-eye.png')
                : require('../../assets/image/open-eye.png')
            "
            alt=""
          >
          </i>
        </el-input>
      </el-form-item>
      <el-form-item label="密码确认" prop="confirmPassword">
        <el-input
          v-model="ruleForm.confirmPassword"
          placeholder="请再次输入新密码"
          :class="{'login-input-password': !passwordVisibleC && ruleForm.confirmPassword}"
          :type="passwordVisibleC ? 'text' : 'password'"
          maxlength="20"
          @mouseenter.native="startTimer(3)"
          @mouseleave.native="cancelTimer(3)"
        >
          <i slot="suffix" @click="togglePasswordVisibility(3)">
            <img
              :src="
                passwordVisibleC
                  ? require('../../assets/image/close-eye.png')
                  : require('../../assets/image/open-eye.png')
              "
              alt=""
            >
          </i>
        </el-input>
      </el-form-item>
      <div class="prompt">
        提示：密码长度8-16位且应包含数字、大小写字母、特殊字符的任意三种！
      </div>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button
        v-if="!callerType"
        @click="handleClose('ruleForm')"
      >取 消</el-button>
      <el-button type="primary" @click="submitForm('ruleForm')">{{
        callerType ? "确认修改" : "确 定"
      }}</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { updatePwd } from '@/api/user'
import { mapGetters } from 'vuex'
import { encrypt } from '@/utils/sm4'
export default {
  name: '',

  components: {},
  props: {
    dialogVisible: Boolean,
    changeInfo: Object,
    peoplePhone: String,
    oldPassword: String
  },

  data() {
    var validatePass1 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入新密码'))
      } else {
        if (this.ruleForm.confirmPassword !== '') {
          this.$refs.ruleForm.validateField('confirmPassword')
        }
        callback()
      }
    }
    var validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入新密码'))
      } else if (value !== this.ruleForm.newPassword) {
        callback(new Error('两次密码输入不一致, 请重新输入 !'))
      } else {
        callback()
      }
    }
    return {
      passwordVisible: false,
      passwordVisibleN: false,
      passwordVisibleC: false,
      timer: null,
      timerN: null,
      timerC: null,
      ruleForm: {
        account: this.account,
        oldPassword: '',
        newPassword: ''
        // confirmPassword: "",
      },
      rules: {
        oldPassword: [
          { required: true, message: '请输入原密码', trigger: 'change' }
        ],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'change' },
          {
            pattern: /^(?=.*[A-Z])(?=.*([\W]|_)).{8,16}$/,
            message:
              '密码长度8-16位且应包含数字、大小写字母、特殊字符的任意三种！',
            trigger: 'blur'
          },
          {
            validator: validatePass1,
            trigger: 'blur'
          }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入新密码', trigger: 'change' },
          {
            validator: validatePass2,
            trigger: 'blur'
            // required: true
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['account']),
    callerType() {
      return this.changeInfo.changeType === '修改密码'
    }
  },

  watch: {
    account: {
      handler() {
        return (this.ruleForm.account = this.account)
      },
      immediate: true
    }
  },

  created() {},

  mounted() {},

  methods: {
    // 关闭弹窗
    handleClose(val) {
      const params = {
        account: val.account || '',
        password: val.newPassword || ''
      }
      if (this.$refs['ruleForm']) this.$refs['ruleForm'].resetFields()
      this.$emit('closeDialog', params)
    },
    // 提交数据
    submitForm() {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          this.changePassword()
        } else {
          return false
        }
      })
    },
    // 调用接口修改密码
    async changePassword() {
      const { confirmPassword, ...data } = this.ruleForm
      // data.password = encrypt(data.password) 加密
      data.account = this.peoplePhone
      // 有表单的密码是手动修改密码，没有就是第一次登录时候修改密码
      data.oldPassword = this.ruleForm.oldPassword || this.oldPassword
      const args = {
        account: data.account,
        newPassword: encrypt(data.newPassword),
        oldPassword: encrypt(data.oldPassword)
      }
      const { code, msg } = await updatePwd(args)
      if (code === 200) {
        this.$message.success('密码修改成功')
        console.log(this.ruleForm, '密码修改成功')
        const params = {
          account: this.peoplePhone,
          newPassword: encrypt(this.ruleForm.newPassword)
        }
        this.handleClose(params)
      } else {
        this.$message.error(msg)
      }
    },
    removeSpaces() {
      // 移除输入中的空格
      this.ruleForm.newPassword = this.ruleForm.newPassword.replace(/\s/g, '')
    },
    togglePasswordVisibility(val) {
      if (val === 1) {
        this.passwordVisible = !this.passwordVisible
      } else if (val === 2) {
        this.passwordVisibleN = !this.passwordVisibleN
      } else {
        this.passwordVisibleC = !this.passwordVisibleC
      }
    },
    startTimer(val) {
      if (val === 1) {
        if (this.timer) return
        this.timer = setTimeout(() => {
          this.passwordVisible = false
        }, 3000)
      } else if (val === 2) {
        if (this.timerN) return
        this.timerN = setTimeout(() => {
          this.passwordVisibleN = false
        }, 3000)
      } else {
        if (this.timerC) return
        this.timerC = setTimeout(() => {
          this.passwordVisibleC = false
        }, 3000)
      }
    },
    cancelTimer(val) {
      if (val === 1) {
        if (this.timer) {
          clearTimeout(this.timer)
          this.timer = null
        }
      } else if (val === 2) {
        if (this.timerN) {
          clearTimeout(this.timerN)
          this.timerN = null
        }
      } else {
        if (this.timerC) {
          clearTimeout(this.timerC)
          this.timerC = null
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.line {
  width: 4px;
  height: 16px;
  background: $brandColor;
  border-radius: 2px;
  margin-right: 10px;
}

.line-box {
  display: flex;
  color: $importanceColor;
  font-size: 16px;
  font-weight: 500;
}

::v-deep .el-dialog {
  min-width: 550px;
}

::v-deep .el-dialog__header {
  text-align: center;
  .el-dialog__title {
    height: 18px;
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: $importanceColor;
    line-height: 18px;
  }
}

::v-deep .dialog-footer {
  display: flex;
  justify-content: center;
}

::v-deep .el-form-item__content {
  .el-input__count {
    bottom: 2px;
    right: 24px;
  }
}

::v-deep .el-input {
  width: 350px;
}

.hint-text {
  margin-left: 10px;
  margin-bottom: 20px;
  height: 18px;
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: $dangerColor;
  line-height: 18px;
}

.prompt {
  margin-top: 20px;
  margin-left: 50px !important;
  height: 17px;
  font-size: 12px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #f67877 !important;
  line-height: 17px;
}
.tips {
  margin: 5px 0px 10px 40px;
  color: rgb(191, 189, 189);
}
::v-deep .el-icon-circle-close {
  color: #c0c4cc;
}
.el-input__suffix-inner {
  img {
    width: 30px;
    height: 30px;
    margin-top: 5px;
    color: #c0c4cc;
  }
}
.login-input-password {
  ::v-deep .el-input__inner {
    // letter-spacing: -6px;
  }
}
</style>
