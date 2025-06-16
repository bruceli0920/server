import router from '@/router'
import store from './store'
import { MessageBox, Message } from 'element-ui'
import NProgress from 'nprogress' // progress bar
import 'nprogress/nprogress.css' // progress bar style
import { getToken } from '@/utils/auth' // get token from cookie
import getPageTitle from '@/utils/get-page-title'
import { getInfo } from '@/api/user'
import api from '@/api/group'

const whiteList = [
  '/login',
  '/404',
  '/noPermission',
  '/home',
  '/activitylist',
  '/activitydetail',
  '/addactivity',
  '/backend/index'
]

router.beforeEach(async(to, from, next) => {
  debugger
  const isLogin = !!`${store?.state?.user?.userId ?? ''}`
  NProgress.start()
  // set page title
  document.title = getPageTitle(to.meta.title)
  if (store.getters?.isRefresh) {
    // 如果是刷新页面
    store.dispatch('permission/setRefreshStatus')
    store.dispatch('permission/setDynamicRouting', store?.getters?.currentMenus || [])
    return next(to.redirectedFrom)
  }
  if (to.path === '/404') {
    next('/')
  }
  if (whiteList.findIndex(v => v === to.path) !== -1) {
    return next()
  }
  // determine whether the user has logged in
  // if (to.path === '/login') {
  //   // if is logged in, redirect to the home page
  //   next({ path: '/' })
  //   NProgress.done()
  // } else {
  //   const roleMenuList = store.getters.roleMenuList
  //   const hasPermission = roleMenuList.find(v => v.path === to.path)
  //   if (hasPermission || to?.meta?.noControl) {
  //     next()
  //   } else {
  //     next({ path: '/noPermission' })
  //   }
  //   NProgress.done()
  // }
  if (isLogin) {
    if (to.path === '/login') {
      // if is logged in, redirect to the home page
      next({ path: '/' })
      NProgress.done()
    } else {
      const roleMenuList = store.getters.roleMenuList
      const hasPermission = roleMenuList.find(v => v.path === to.path)
      if (hasPermission || to?.meta?.noControl) {
        next()
      } else {
        next({ path: '/noPermission' })
      }
      NProgress.done()
    }
  } else {
    // 未登录，不在白名单的都跳转到首页
    // next()
    // 登录过期处理
    MessageBox.confirm('登陆已过期，请重新登陆', '', {
      confirmButtonText: '确 定',
      cancelButtonText: '取 消',
      type: 'warning'
    }).finally(async() => {
      await store.dispatch('user/resetToken')
      localStorage.clear()
      if (whiteList.findIndex(v => v === to.path) !== -1) {
        next()
      } else {
        location.href = '/home'
      }
    })
  }
})

router.afterEach((to, from, next) => {
  // finish progress bar
  NProgress.done()
})
