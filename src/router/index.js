import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)
import { pages } from '@/router/component-config.js' // 路由映射页面组件
import Layout from '@/layout'
import LayoutNo from '@/layout/no-menu-layout'
import Building from '@/views/error/building.vue'
import serviceHallRoutes from '@/router/modules/service-hall.js' // 实训服务大厅路由
import taskRoutes from '@/router/modules/task.js' // 实训任务管理路由
import topicRoutes from '@/router/modules/topic.js' // 实训课题管理路由
import statRoutes from '@/router/modules/stat.js' // 实训统计分析路由
import systemRoutes from '@/router/modules/system.js' // 实训统计分析路由
import maintenanceRoutes from '@/router/modules/maintenance.js' // 检修验证路由
import backendRoutes from '@/router/modules/backend.js' // 有菜单的管理后台页面路由
import noMenuBackendRoutes from '@/router/modules/no-menu-backend.js' // 无菜单的管理后台页面路由

export const constantRoutes = [
  // 没有菜单的单独页面
  {
    path: '/',
    component: LayoutNo,
    redirect: '/home',
    meta: { title: '门户' },
    hidden: true,
    children: [
      {
        path: 'home',
        name: 'home',
        component: () => import('@/views/home/index'),
        meta: { title: '门户首页', icon: 'home' },
        hidden: true
      },
      {
        path: 'activitylist',
        name: 'activityList',
        component: () => import('@/views/home/activity-list'),
        meta: { title: '活动列表', icon: 'home' },
        hidden: true
      },
      {
        path: 'activitydetail',
        name: 'activityDetail',
        component: () => import('@/views/home/activity-detail'),
        meta: { title: '活动详情', icon: 'home' },
        hidden: true
      },

      {
        path: 'addactivity',
        name: 'addActivity',
        component: () => import('@/views/home/add-activity'),
        meta: { title: '新增活动', icon: 'home', hideMenu: true, noControl: true },
        hidden: true
      },
      {
        path: "lookback",
        name: "lookback",

        component: () => import("@/views/service-hall/practical-lookback/lookback-list/index.vue"),
        meta: { title: "实训任务回顾", icon: "assets", hideMenu: false },
      },

      {
        path: "lookbackdetails",
        name: "lookbackdetails",
        component: () => import("@/views/service-hall/practical-lookback/lookback-persondetails/index.vue"),
        meta: { title: "实训任务回顾-人员详情", icon: "assets", hideMenu: false },
      },
    ]
  },


  // ...backendRoutes, // 有菜单的管理后台页面路由
  // ...noMenuBackendRoutes, // 无菜单的管理后台页面路由
  // ...serviceHallRoutes, // 实训服务大厅路由
  // ...taskRoutes, // 实训任务管理路由
  // ...topicRoutes, // 实训课题管理路由
  // ...statRoutes, // 实训统计分析路由
  // ...systemRoutes, // 实训统计分析路由
  {
    path: '/noPermission',
    component: () => import('@/views/error/noPermission.vue'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error/404'),
    hidden: true
  },
  {
    path: '*',
    redirect: '/404',
    hidden: true
  },



]

const createRouter = () => new Router({
  mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})

const router = createRouter()

export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}
export const pageComponents = pages
export default router
