<template>
  <div class="login-container">
    <div class="login">
      <div class="login-main">
        <transition name="el-zoom-in-center">
          <el-form
            ref="loginForm"
            :model="loginForm"
            :rules="rules"
            class="login-form"
            auto-complete="off"
            label-position="left"
          >
            <h2 class="title-header">统一实训管理工具</h2>
            <div class="title-container">
              <h3 class="title">账号登录</h3>
              <div
                style="
                  width: 74px;
                  height: 2px;
                  background: #4568dc;
                  border-radius: 2px;
                  margin-bottom: 20px;
                  margin-left: 0;
                "
              />
            </div>
            <el-form-item prop="loginCode" style="margin-top: 10px">
              <el-input
                v-model="loginForm.loginCode"
                tabindex="1"
                placeholder="请输入用户名"
                maxlength="20"
                class="login-input"
                @keyup.enter.native="handleLogin"
              />
            </el-form-item>

            <el-form-item prop="password" style="margin-top: 0px">
              <el-input
                v-model="loginForm.password"
                class="login-input"
                :type="passwordType"
                placeholder="请输入密码"
                name="password"
                tabindex="2"
                maxlength="20"
                @keyup.enter.native="handleLogin"
              />
            </el-form-item>

            <el-form-item v-if="false" prop="validCode" style="margin-top: 0px">
              <el-input
                v-model="loginForm.validCode"
                class="login-input"
                placeholder="请输入验证码"
                tabindex="3"
                maxlength="4"
                @keyup.enter.native="handleLogin"
              />
              <div class="validCodePic">
                <img
                  :src="imgSource"
                  class="img"
                  @click="getVerificationCode"
                >
              </div>
            </el-form-item>

            <el-button
              :loading="loading"
              type="primary"
              class="login-btn"
              @click.native.prevent="handleLogin"
            >登 录</el-button>
          </el-form>
        </transition>
        <!-- <div class="login-foot">系统版本: 1.0.0</div> -->
      </div>
    </div>
  </div>
</template>

<script>
import { init, login, getInfo } from '@/api/user'
import { setToken } from '@/utils/auth'
import { Encrypt, Decrypt } from '@/utils/crypto'
// import { EventBus } from "@/api/bus.js";

export default {
  name: 'LoginMain',
  components: {},
  data() {
    return {
      imgSource: '',
      loginInfo: {
        authenticationType: 'password',
        authenticationInfo: {}
      },
      loginForm: {
        loginCode: '',
        password: '',
        captchaId: '',
        validCode: ''
      },
      rules: {
        loginCode: [
          { required: true, message: '请输入用户名', trigger: 'change' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'change' }
        ],
        validCode: [
          { required: true, message: '请输入验证码', trigger: 'change' }
        ]
      },
      passwordType: 'password',
      loading: false,
      redirect: undefined
    }
  },

  computed: {},

  // watch: {
  //   $route: {
  //     handler: function(route) {
  //       this.redirect = route.query && route.query.redirect
  //     },
  //     immediate: true
  //   }
  // },

  created() {},

  mounted() {
    // this.getVerificationCode()
    // 监听到请求有异常情况
    // EventBus.$on("requestError", (msg) => {
    //   console.log('接收到消息:'+msg)
    //   this.get_img();
    // });
  },

  destroyed() {
    //   EventBus.$off('requestError', {})
  },

  methods: {
    async getVerificationCode() {
      const {
        result,
        resultInfo: { message, resultCode }
      } = await init().catch(function(err) {
        this.$message.error('验证码获取错误')
        return false
      })

      if (resultCode !== 200) {
        this.$message.error(message)
        return false
      } else {
        this.loginForm.captchaId = result
        this.imgSource =
          process.env.VUE_APP_BASE_API + '/captcha/draw/' + result
      }
    },

    handleLogin() {
      this.loginInfo.authenticationInfo = this.loginForm

      this.$refs['loginForm'].validate((valid) => {
        if (valid) {
          this.onLogin()
        } else {
          return false
        }
      })
    },

    async onLogin() {
      const params = {
        phone: this.loginForm?.loginCode || '',
        password: this.loginForm?.password || ''
      }
      params.password = Encrypt(params.password)
      try {
        const res = await login(params)
        const routeList = []
        const setList = (list, routeList = []) => {
          list.forEach((i) => {
            if (i.pid != -1) {
              const pathArr = i.path.split('/')
              i.key = `/${pathArr[pathArr.length - 1]}`
            } else {
              i.key = i.path
            }
            routeList.push(i)
            if (i.children) {
              setList(i.children, routeList)
            }
          })
        }

        setList(res.data.menus, routeList)
        const routes = JSON.parse(JSON.stringify(this.$router.options.routes))
        const filterRoutes = (routes) => {
          if (routes.children) {
            filterRoutes(routes.children)
          }
          return routes.filter((v) => {
            if (v.hidden) {
              routeList.unshift(v)
            }
            const select = routeList.find((i) => i.key === v.path)
            return !!select
          })
        }
        const currentRoutes = filterRoutes(routes)
        const permissionButtons = [{ id: '111', name: 'tttt' }]
        this.$store.dispatch('permission/setMenuList', currentRoutes)
        this.$store.dispatch('permission/setRoleMenuList', routeList)
        this.$store.dispatch('permission/setRoleButtonList', permissionButtons)

        // this.$router.options.routes = res.data.menus
        // this.$router.options = []

        // this.$router.push({path: '/home'})
        // 缓存token
        const token = '123'
        this.$store.dispatch('user/saveTokenToStore', token)
        setToken(token)

        // 获取用户信息
        // const { result } = await getInfo()
        // if (result.status === 1) {
        //   this.$store.dispatch('user/saveUserInfo', result)
        // }
        this.$store.dispatch('user/saveUserInfo', {
          userId: res.data.id,
          avatar: '',
          menus: [],
          status: '',
          userName: res.data.userName,
          phone: res.data.phone,
          nickName: '',
          userRoles: [res.data.roleId]
        })
      } catch (err) {
        // 获取图形验证码或账号输入错误
        // this.getVerificationCode()
        // console.log('图形验证码或账号输入错误')
        return false
      }

      // to generate dynamic routes controlled by server
      // const menus = this.$store.getters.menus
      // const paths = []
      // menus.forEach(menu => paths.push(menu.path))
      // this.$store.dispatch('permission/generateRoutes', paths)
      this.$router.push('/')
      this.loading = false
    }
  }
}
</script>

<style lang="scss" scoped>
/* 修复input 背景不协调 和光标变色 */
/* Detail see https://github.com/PanJiaChen/vue-element-admin/pull/927 */

$bg: #283443;
$light_gray: #fff;
$cursor: #fff;

@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  .login-container .el-input input {
    color: $cursor;
  }
}

/* reset element-ui css */
.login-container {
  .el-input {
    display: inline-block;
    height: 44px;
    // width: 85%;

    input {
      background: transparent;
      // border: 0px;
      -webkit-appearance: none;
      // border-radius: 0px;
      padding: 12px 5px 12px 15px;
      color: #333333;
      height: 32px;
      line-height: 32px;
      // caret-color: $cursor;
      -webkit-box-shadow: 0 0 0 1000px white inset !important;
      &:-webkit-autofill {
        box-shadow: 0 0 0px 1000px white inset !important;
        -webkit-text-fill-color: #333333 !important;
      }
    }
  }

  .el-form-item {
    // border: 1px solid rgba(255, 255, 255, 0.1);
    // background: rgba(0, 0, 0, 0.1);
    // border-radius: 5px;
    // color: #454545;
  }
}
.el-checkbox__input.is-checked + .el-checkbox__label {
  color: #357cff;
}

::v-deep .el-form-item__error {
  margin-left: 25px;
}

::v-deep .el-input__inner {
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
}
</style>

<style lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #eee;
body {
  height: 100%;
}

.editItem {
  margin-bottom: 30px !important;
}

.login-container {
  display: inline-block;
  position: absolute;
  height: 640px;
  width: 523px;

  // width: 100%;
  background-color: #ffffff;

  .login {
    float: right;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    .login-main {
      width: 80%;
      height: 20%;
      transform: translate(0%, 30%);
      margin: 0 auto;
    }
    .login-foot {
      position: absolute;
      margin-top: 20px;
      right: 5px;
      width: 111px;
      height: 20px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      line-height: 20px;
    }
  }

  .login-form {
    // position: absolute;
    // width: 414px;
    // max-width: 100%;
    // height: 430px;
    // top:250px;
    top: calc((100% + 95px - 430px) / 2);
    right: 300px;
    background: #fff;
    // padding: 20px 36px;
    // box-shadow: 0 5px 14px 14px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    margin: 0 auto;
    overflow: hidden;
    &.login-form-media {
      width: 434px;
      height: 505px;
      top: calc((100% + 95px - 505px) / 2);
    }
    &.login-form-high {
      width: 434px;
      height: 500px;
      top: calc((100% + 95px - 500px) / 2);
    }
    .login-btn {
      margin-top: 60px;
      margin-left: 21px;

      width: 376px;
      height: 44px;
      background: #4568dc;
      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.5);
      border-radius: 6px;

      font-size: 16px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #ffffff;
      line-height: 22px;
    }
    .login-label {
      color: #999;
      font-size: 14px;
      padding-left: 10px;
      line-height: 16px;
      height: 16px;
    }
    .login-input {
      // color: rgb(255, 0, 0);
      border-left: medium none;
      border-right: medium none;
      border-top: medium none;
      // border-bottom: 1px solid #e4e4e4;
      outline: none;
      // color: #333333;
      padding: 10px;
      width: 100%;
    }
    .validCodePic {
      // width: 90%;
      // height: 90%;
      margin-top: -50px;
      position: fixed;
      right: 12px;
    }
    .login-input:-moz-placeholder {
      color: #999; //Firefox V18及以下
      opacity: 1;
      font-size: 16px;
    }

    .login-input::-moz-placeholder {
      color: #999;
      opacity: 1; //Firefox 19
      font-size: 16px;
    }

    .login-input:-ms-input-placeholder {
      color: #999; //IE 10
      font-size: 16px;
    }

    .login-input::-webkit-input-placeholder {
      color: #999; //chorme, safari
      font-size: 16px;
    }
    .forget-password {
      float: right;
      cursor: pointer;
      color: #357cff;
      font-size: 14px;
    }
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }

  .title-header {
    top: 40px;
    text-align: center;
    color: #666666;
    font-size: 24px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    line-height: 33px;
  }

  .title-container {
    position: relative;
    display: flex;
    flex-direction: column;
    // border-bottom:1px solid #057AFF;

    .title {
      margin: 30px 0 12px 0px;
      height: 25px;
      font-size: 18px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #333333;
      line-height: 25px;
    }

    .set-language {
      color: #fff;
      position: absolute;
      top: 3px;
      font-size: 18px;
      right: 0px;
      cursor: pointer;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }

  .thirdparty-button {
    position: absolute;
    right: 0;
    bottom: 6px;
  }

  @media only screen and (max-width: 470px) {
    .thirdparty-button {
      display: none;
    }
    .login-form.login-form-high {
      right: 20px;
    }
  }
  @media only screen and (max-width: 1300px) {
    .login-form {
      right: 150px;
    }
    .login-form.login-form-high {
      right: 150px;
    }
  }
}
</style>
