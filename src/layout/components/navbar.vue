<template>
  <div class="navbar">
    <div class="left-menu">
      <!-- <img src="@/icons/images/navBar/company-logo.png" class="company-logo"> -->
      <img src="@/assets/image/inlogo.png" class="company-logo">
      <!-- <hamburger
        v-if="showHamburger"
        :is-active="sidebar.opened"
        class="hamburger-container"
        @toggleClick="toggleSideBar"
      /> -->
      <span class="product-name home-title">统一实训管理工具</span>
      <div
        v-if="$route.name !== 'home'"
        class="product-name homePage"
        @click="goHome"
      >
        <img src="@/assets/image/home.png" alt="" class="homePage">
        <span>首页</span>
      </div>
      <div v-if="userName" class="product-name homePage" @click="enterInto">
        <img src="@/assets/image/fwdt.png" alt="" class="homePage">
        <span>服务大厅</span>
      </div>
    </div>

    <div class="right-menu">
      <!-- <themepicker class="themepicker" /> -->
      <!-- <screenfull id="screenfull" class="screenfull hover-effect" />
      <screenlock class="screenlock" />-->
      <el-button
        v-if="!userName"
        style="margin-right: 10px; color: #fff"
        type="text"
        @click="loginDialog"
      >登 录</el-button>
      <!-- 旧的头像操作区域 -->
      <div v-if="userName && false" class="avatar-wrapper">
        <!-- <svg-icon icon-class="avatar-man" class="user-avatar" /> -->
        <img src="@/assets/image/avatar-man.png" class="user-avatar">
        <el-dropdown
          class="avatar-container"
          trigger="hover"
          placement="top-start"
        >
          <div>
            <span class="username">{{ userName }}</span>
            <div class="username">{{ nowRole }}</div>
          </div>
          <el-dropdown-menu slot="dropdown" class="user-dropdown">
            <el-dropdown-item
              v-for="(item, index) in roles"
              :key="index"
              @click.native.prevent="handleClick(item)"
            >
              <span style="display: block">{{ item.roleName }}</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
      <el-dropdown
        v-if="userName && false"
        class="avatar-container"
        trigger="hover"
      >
        <i class="el-icon-caret-bottom" />
        <el-dropdown-menu slot="dropdown" class="user-dropdown">
          <el-dropdown-item>
            <span style="display: block">{{ nowRole }}</span>
          </el-dropdown-item>
          <!-- <el-dropdown-item divided>
            <span style="display: block">联系电话：{{ phone }}</span>
          </el-dropdown-item> -->
          <el-dropdown-item divided>
            <span style="display: block">{{ userOrgName }}</span>
          </el-dropdown-item>
          <!-- <el-dropdown-item @click.native="openDialog">
            <span style="display: block">修改密码</span>
          </el-dropdown-item>-->
          <el-dropdown-item divided @click.native.prevent="openLogoutDialog">
            <span style="display: block">退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <!-- 新的头像操作区域 trigger="manual"-->
      <el-popover
        v-if="userName"
        v-model="visiblePopover"
        placement="bottom-start"
        width="240"
        trigger="click"
      >
        <div slot="reference" class="avatar-wrapper">
          <img src="@/assets/image/avatar-man.png" class="user-avatar">
          <span class="username">{{ userName }}</span>
          <i class="el-icon-arrow-down" />
        </div>
        <div class="user-info">
          <div class="user-info-item">
            <div class="item-label">单位</div>
            <div class="item-value">{{ userOrgName }}</div>
          </div>
          <div class="user-info-item">
            <div class="item-label">角色</div>
            <div class="item-value">
              <el-dropdown>
                <div class="item-value-icon">
                  <span>{{ nowRole }}</span><i class="el-icon-arrow-down" />
                </div>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item
                    v-for="(item, index) in roles"
                    :key="index"
                    @click.native.prevent="handleClick(item)"
                  >
                    <span style="display: block">{{ item.roleName }}</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </div>
          </div>
          <div class="user-info-item">
            <el-button
              type="primary"
              @click="updatePassword"
            >修改密码</el-button>
            <!-- <el-button type="primary" @click="handleClickControl"
              ><span>{{
                nowRoleId === 16 ? "操作台" : "控制台"
              }}</span></el-button
            > -->
            <el-button
              type="primary"
              @click="openLogoutDialog"
            >退出登录</el-button>
          </div>
        </div>
      </el-popover>
    </div>

    <change-password
      v-if="dialogVisible"
      :dialog-visible="dialogVisible"
      :change-info="changeInfo"
      :people-phone="peoplePhone"
      :old-password="oldPassword"
      @closeDialog="closeDialog"
    />

    <el-dialog
      title="提示"
      :visible.sync="logoutDialogVisible"
      width="30%"
      lock-scroll
      :before-close="closeLogoutDialog"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      append-to-body
    >
      <span class="el-icon-warning" />
      <span>确认退出当前账号吗?</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="logoutDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmLogoutDialog">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 登录弹窗 -->
    <el-dialog
      title="账号登录"
      :visible.sync="loginDialogVisible"
      :before-close="closeLoginDialog"
      width="30%"
      center
    >
      <template #title>
        <div class="login-title">
          <div class="login-title-item" :class="{isActived: loginType === 2}" @click="changeLoginType(2)">账号登录</div>
          <div class="login-title-item item-sign" :class="{isActived: loginType === 1}" @click="changeLoginType(1)">考号登录</div>
        </div>
      </template>
      <el-form
        ref="loginForm"
        :model="loginForm"
        :rules="rules"
        class="login-form"
        auto-complete="off"
        label-position="left"
      >
        <el-form-item prop="account" :label="accountLabel" style="margin-top: 10px">
          <el-input
            v-model="loginForm.account"
            tabindex="1"
            placeholder="请输入账号"
            maxlength="30"
            class="login-input"
            @keyup.enter.native="handleLogin"
          />
        </el-form-item>

        <el-form-item prop="password" label="密码" style="margin-top: 0px">
          <el-input
            v-model="loginForm.password"
            class="login-input"
            placeholder="请输入密码"
            name="password"
            tabindex="2"
            maxlength="20"
            :type="passwordVisible ? 'text' : 'password'"
            @keyup.enter.native="handleLogin"
            @mouseenter.native="startTimer"
            @mouseleave.native="cancelTimer"
          >
            <i
              slot="suffix"
              @click="togglePasswordVisibility"
            >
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
        <!-- <div class="popover">
          <el-popover
            placement="top-start"
            width="260"
            trigger="hover"
            content="请联系实训管理员进行密码重置。重置密码后，请以账号＋初始密码Sgcc.6186进行登录！"
          >
            <div slot="reference">忘记密码？</div>
          </el-popover>
        </div> -->

        <el-button
          :loading="loading"
          type="primary"
          class="login-btn"
          @click.native.prevent="handleLogin"
        >登 录</el-button>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import hamburger from '@/components/hamburger/hamburger'
import screenfull from '@/components/screenfull/screenfull'
import screenlock from '@/components/screenlock/screenlock'
import themepicker from '@/components/themepicker/themepicker'
import changePassword from '@/components/changePassword/changePassword'
import { init, login, getInfo, chooseRole, loginOutUser } from '@/api/user'
import { setToken, removeToken } from '@/utils/auth'
import { encrypt, decrypt } from '@/utils/sm4' // sm4加密
import _ from 'lodash'
import { time } from 'echarts'
import { title } from '@/settings'
import router, { pageComponents } from '@/router'
export default {
  name: 'Navbar',
  components: {
    hamburger,
    screenfull,
    screenlock,
    themepicker,
    changePassword
  },
  data() {
    return {
      passwordVisible: false,
      timer: null,
      dialogVisible: false,
      logoutDialogVisible: false,
      loginDialogVisible: false,
      changeInfo: {
        changeType: '设置登录新密码',
        changeHint: this.userName
      },
      loginForm: {
        account: '',
        password: '',
        captchaId: '',
        validCode: ''
      },
      peoplePhone: null,
      oldPassword: null,
      rules: {
        account: [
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
      visiblePopover: false,
      loginType: 2
    }
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'userName',
      'roles',
      'phone',
      'userOrgName',
      'nowRoleId',
      'menuList',
      'currentMenuList',
      'account'
    ]),
    showHamburger() {
      return !this.$route?.meta?.hideMenu
    },
    nowRole() {
      const a = this.roles?.find((item) => Number(item.id) === Number(this.nowRoleId))
      return a?.roleName || '--'
    },
    accountLabel() {
      return this.loginType === 1 ? '考号' : '账号'
    }
  },
  watch: {
    userName: {
      handler() {
        return (this.changeInfo.changeHint = this.userName)
      },
      immediate: true
    }
  },
  created() {},
  methods: {
    handleClickControl() {
      if (Number(this.nowRoleId) === 16) {
        this.$router.push('/sxfwdt/wdsx/sxczt')
      } else if (Number(this.nowRoleId) === 15) {
        this.$router.push('/sxfwdt/wdsx/sxpftlist')
      } else {
        this.$router.push('/sxfwdt/wdsx/sxkztList')
      }
      // this.$router.push({ path: "/backend/index" });
      this.visiblePopover = false
    },
    // 切换角色
    handleClick(item) {
      if (item.id === this.nowRoleId) return
      this.visiblePopover = false
      const info = {
        roleId: item.id,
        phone: this.phone,
        account: this.account
      }
      chooseRole(info).then((res) => {
        if (res.code === 200) {
          this.$store.dispatch(
            'permission/setCurrentMenus',
            _.cloneDeep(res?.data?.menus || [])
          )
          // 设置动态路由
          this.$store.dispatch(
            'permission/setDynamicRouting',
            _.cloneDeep(res?.data?.menus || [])
          )
          const routeList = []
          const setList = (list, routeList = []) => {
            list.forEach((i) => {
              if (i.pid !== -1) {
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
          // const routes = JSON.parse(JSON.stringify(this.$router.options.routes))
          // const routes = _.cloneDeep(this.$router.options.routes);
          const routes = _.cloneDeep(this.currentMenuList)
          const filterRoutes = (routes) => {
            if (routes.children) {
              filterRoutes(routes.children)
            }
            return routes.filter((v) => {
              if (v.meta?.noControl) {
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
          this.$store.dispatch(
            'permission/setRoleButtonList',
            permissionButtons
          )
          // 缓存token
          const token = res?.data?.token ?? 'yyy'
          this.$store.dispatch('user/saveTokenToStore', token)
          setToken(token)
          this.$store.dispatch('user/saveUserInfo', {
            userId: res.data.id,
            avatar: '',
            menus: [],
            status: '',
            userName: res.data.userName,
            phone: res.data.phone,
            account: res.data.account,
            nickName: '',
            roles: res.data.roleList,
            userOrgName: res.data.userOrgName,
            userOrgId: res.data.userOrgId,
            nowRoleId: res.data.nowRoleId,
            roleGrade: res.data.roleGrade
          })
          // this.$router.push({ path: "/backend/index" });
          // this.goPage()
          // window.location.reload()
          this.goServiceHall()
        } else {
          this.loginOutUser()
        }
      })
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    openDialog() {
      this.dialogVisible = true
    },
    closeDialog(data) {
      if (data.account && data.password) {
        this.dialogVisible = false // 密码修改完成关闭修改密码窗口
        this.loginDialogVisible = true // 密码修改完成打开登录窗口
        if (this.$refs['loginForm']) this.$refs['loginForm'].resetFields()
        // this.onLogin(data) 密码修改完成后直接登录
      } else if (data.account) {
        this.dialogVisible = false
        this.loginOutUser()
        if (this.$refs['loginForm']) this.$refs['loginForm'].resetFields()
      } else {
        this.dialogVisible = false
        if (this.$refs['loginForm']) this.$refs['loginForm'].resetFields()
      }
    },
    updatePassword() {
      this.dialogVisible = true
      this.peoplePhone = this.account
      this.changeInfo.changeType = '修改密码'
    },
    openLogoutDialog() {
      this.logoutDialogVisible = true
    },
    loginDialog() {
      this.loginDialogVisible = true
    },
    closeLoginDialog() {
      this.loginDialogVisible = false
      this.$refs['loginForm'].resetFields()
    },
    closeLogoutDialog() {
      this.logoutDialogVisible = false
    },
    confirmLogoutDialog() {
      this.logoutDialogVisible = false
      this.loginOutUser()
    },
    async loginOutUser() {
      const { msg, code } = await loginOutUser({
        phone: this.phone,
        account: this.account
      })
      if (code === 200) {
        this.logout()
      }
    },
    async logout() {
      await this.$store.dispatch('user/resetToken')
      localStorage.clear()
      removeToken()
      window.location.href = `${window.location.origin}/home`
      // this.$router.push(`/`)
    },
    handleLogin() {
      this.$refs['loginForm'].validate((valid) => {
        if (valid) {
          this.onLogin()
        } else {
          return false
        }
      })
    },

    async onLogin(data) {
      const params = {
        account: this.loginForm?.account || '',
        password: encrypt(this.loginForm?.password || '') // 加密
        // password: this.loginForm?.password || ''
      }
      if (data) {
        params.account = data.account
        params.password = data.password
      }
      params.loginType = this.loginType
      try {
        const res = await login(params)
        this.$message({
          message: res.msg,
          type: res.code === 200 ? 'success' : 'error'
        })
        if (res.code === 200) {
          this.loginDialogVisible = false
          // if (res.data?.updatePassword) {
          //   // 缓存token
          //   const token = res?.data?.token ?? ''
          //   this.$store.dispatch('user/saveTokenToStore', token)
          //   setToken(token)
          //   this.peoplePhone = this.loginForm.account
          //   this.oldPassword = this.loginForm.password
          //   this.dialogVisible = true
          //   return
          // }
          if (!res.data) {
            // 缓存token
            const token = res?.data?.token ?? 'yyy'
            this.$store.dispatch('user/saveTokenToStore', token)
            setToken(token)
            this.peoplePhone = this.loginForm.account
            this.oldPassword = this.loginForm.password
            this.dialogVisible = true
            return
          }
          this.$store.dispatch('user/saveUserInfo', {
            userId: res.data.id,
            avatar: '',
            menus: [],
            status: '',
            userName: res.data.userName,
            phone: res.data.phone,
            account: res.data.account,
            nickName: '',
            roles: res.data.roleList,
            userOrgName: res.data.userOrgName,
            userOrgId: res.data.userOrgId,
            nowRoleId: res.data.nowRoleId,
            roleGrade: res.data.roleGrade
          })
          this.$store.dispatch('permission/setRefreshStatus')
          this.$store.dispatch(
            'permission/setCurrentMenus',
            _.cloneDeep(res?.data?.menus || [])
          )
          this.$store.dispatch(
            'permission/setDynamicRouting',
            _.cloneDeep(res?.data?.menus || [])
          )
          const routeList = []
          const setList = (list, routeList = []) => {
            list.forEach((i) => {
              if (i.pid !== -1) {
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
          // 设置动态路由
          setList(res.data.menus, routeList)
          // const routes = _.cloneDeep(this.$router.options.routes);
          const routes = _.cloneDeep(this.currentMenuList)
          const filterRoutes = (routes) => {
            if (routes.children) {
              filterRoutes(routes.children)
            }
            return routes.filter((v) => {
              if (v.meta?.noControl) {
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
          this.$store.dispatch(
            'permission/setRoleButtonList',
            permissionButtons
          )
          // 缓存token
          const token = res?.data?.token ?? 'yyy'
          this.$store.dispatch('user/saveTokenToStore', token)
          setToken(token)
          // this.$store.dispatch("user/saveUserInfo", {
          //   userId: res.data.id,
          //   avatar: "",
          //   menus: [],
          //   status: "",
          //   userName: res.data.userName,
          //   phone: res.data.phone,
          //   nickName: "",
          //   roles: res.data.roleList,
          //   userOrgName: res.data.userOrgName,
          //   userOrgId: res.data.userOrgId,
          //   nowRoleId: res.data.nowRoleId,
          // });
          this.$refs['loginForm'].resetFields()
        } else {
          this.dialogVisible = false
          this.$refs['loginForm'].resetFields()
        }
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
      // this.goPage(true)
      this.goServiceHall()
      this.loading = false
    },
    goPage(isLogin) {
      const numberNowRoleId = Number(this.nowRoleId)
      // 平台管理员
      if (numberNowRoleId === 13) { return this.$router.push('/sxfwdt/sxkztList') }
      // 实训管理员
      if (numberNowRoleId === 14) { return this.$router.push('/sxfwdt/sxkztList') }
      // 评委
      if (numberNowRoleId === 15) { return this.$router.push('/sxfwdt/sxpftlist') }
      // 实训人员
      if (numberNowRoleId === 16) return this.$router.push('/sxfwdt/sxczt')
      // 观摩人员
      if (numberNowRoleId === 17) return this.$router.push('/sxfwdt/gst')
      // 调度员角色
      if (numberNowRoleId === 18) return this.$router.push('/sxfwdt/wdsx/dispatchplatformList')
      if (isLogin) {
        this.$router.push('/')
      } else {
        this.$router.push('/sxfwdt')
      }
    },
    goHome() {
      this.$router.push('/')
    },
    goServiceHall() {
      if (this.menuList?.[0]?.redirect) {
        return this.$router.push({
          path: this.menuList?.[0]?.redirect
        })
      }
      if (this.menuList?.[0]?.path) {
        return this.$router.push({
          path: this.menuList?.[0]?.path
        })
      }
      this.$router.push('/')
    },
    enterInto() {
      if (this.menuList && this.menuList.length) {
        this.$router.push({
          path: this.menuList[0]?.path || '/'
        })
      } else {
        this.$router.push('/')
      }
    },
    togglePasswordVisibility() {
      this.passwordVisible = !this.passwordVisible
    },
    startTimer() {
      if (this.timer) return
      this.timer = setTimeout(() => {
        this.passwordVisible = false
      }, 3000)
    },
    cancelTimer() {
      if (this.timer) {
        clearTimeout(this.timer)
        this.timer = null
      }
    },
    changeLoginType(type) {
      this.loginType = type
      if (this.$refs['loginForm']) this.$refs['loginForm'].resetFields()
      // 考号登录
      if (type === 1) {
        return
      }
      // 账号登录
      if (type === 2) {
        return
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/themes.scss";
.navbar {
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 70px;
  white-space: nowrap;
  z-index: 10;
  // background: linear-gradient(90deg, $transColor1 0%, $transColor2 100%);
  background: linear-gradient(360deg, #006e61 0%, #38cfaf 100%);
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .left-menu {
    display: flex;
    justify-content: space-between;
    height: 100%;
    .company-logo {
      margin: auto;
      margin-left: 20px;
      width: 195px;
      height: 70px;
    }
    .company-name {
      margin: auto;
      margin-left: 10px;
      font-size: 32px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: #f3f5f7;
      line-height: 45px;
    }
    .hamburger-container {
      margin: auto;
      margin-left: 10px;
      width: 32px;
      height: 22px;
      padding-top: 5px;
      cursor: pointer;
      transition: background 0.3s;
      -webkit-tap-highlight-color: transparent;
      &:hover {
        background: rgba(0, 0, 0, 0.025);
      }
    }
    .product-name {
      margin: auto;
      margin-left: 10px;
      height: 38px;
      font-size: 24px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 700;
      color: #ffffff;
      line-height: 40px;
    }
    .homePage {
      cursor: pointer;
      font-size: 14px;
      font-weight: normal;
      margin-left: 20px;
      margin-right: 4px;
      display: flex;
      align-items: center;
      img {
        width: 18px;
        height: 16px;
        vertical-align: middle;
      }
    }
    .home-title {
      position: relative;
      margin-left: 6px;
      font-weight: 600;
      font-size: 14px;
      height: auto;
      line-height: 1;
      top: 10px;
      margin-right: 20px;
      &::before {
        content: " ";
        position: absolute;
        width: 2px;
        height: 14px;
        background-color: #ffffff;
        left: -10px;
      }
    }
  }

  .right-menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    &:focus {
      outline: none;
    }
    .avatar-wrapper {
      display: flex;
      justify-content: space-between;
      margin-right: 44px;
      height: 100%;
      align-items: center;
      cursor: pointer;
      .username {
        margin-left: 10px;
        height: 20px;
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #ffffff;
        line-height: 20px;
      }
      .user-avatar {
        margin: auto;
        // margin-right: 6px;
        width: 28px;
        height: 28px;
      }
      i {
        color: #fff;
        margin: 0px 5px;
      }
    }
    .avatar-container {
      display: flex;
      justify-content: space-between;
      cursor: pointer;
      .el-icon-caret-bottom {
        margin: auto;
        margin-right: 20px;
        padding-top: 10px;
        font-size: 24px;
        color: #fff;
      }
    }
    .screenlock {
      align-items: center;
      width: 30px;
      height: 30px;
      margin: auto 0;
      margin-right: 24px;
      padding-top: 6px;
      padding-left: 6px;
      cursor: pointer;
    }
    .screenfull {
      align-items: center;
      width: 30px;
      height: 30px;
      margin: auto 0;
      margin-right: 24px;
      padding-top: 2px;
      padding-left: 8px;
      cursor: pointer;
      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;
        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }
    .themepicker {
      align-items: center;
      width: 20px;
      height: 20px;
      margin: auto 0;
      margin-right: 14px;
      padding-top: 2px;
    }
  }
}

::v-deep .el-dialog {
  margin-top: 30vh !important;
  min-width: 500px;
}
::v-deep .el-icon-warning {
  color: $warningColor;
  font-size: 24px;
  margin-right: 15px;
  transform: translateY(4px);
}

::v-deep .el-dialog__body {
  padding: 10px 20px;
  .popover {
    cursor: pointer;
    width: 115px;
    text-align: left;
  }
}
.login-form {
  padding: 20px;
  text-align: center;
  ::v-deep .el-input {
    width: 80%;
  }
}
.user-info {
  .user-info-item {
    line-height: 44px;
    display: flex;
    justify-content: center;
    margin-bottom: 12px;
    font-size: 16px;
    &:last-child {
      margin-top: 32px;
    }
    .item-label {
      margin-right: 12px;
    }
    .item-value {
      flex: 1;
      .item-value-icon {
        cursor: pointer;
      }
    }
  }
}
.el-input__suffix-inner {
  img {
    width: 30px;
    height: 30px;
    margin-top: 5px;
    color: #c0c4cc;
  }
}
.login-title {
  display: flex;
  align-items: center;
  .login-title-item {
    position: relative;
    margin-right: 24px;
    cursor: pointer;
    &:hover {
      color: #38cfaf;
    }
    &.isActived {
      color: #38cfaf;
    }
  }
  .item-sign {
    &::before {
      position: absolute;
      left: -12px;
      top: 1px;
      content: ' ';
      height: 16px;
      width: 2px;
      border-radius: 2px;
      background-color: #38cfaf;
    }
  }
}
</style>
