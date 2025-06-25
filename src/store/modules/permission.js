// import router, { asyncRoutes, constantRoutes, resetRouter } from '@/router'
import router, { constantRoutes, resetRouter, pageComponents } from '@/router'
import { time } from 'echarts'
import _ from 'lodash'
/**
 * Use meta.role to determine if the current user has permission
 * @param roles
 * @param route
 */
// function hasPermission(roles, route) {
//   if (route.meta && route.meta.roles) {
//     return roles.some(role => route.meta.roles.includes(role))
//   } else {
//     return true
//   }
// }

function setRouteItem(v) {
  let children = null
  if (v.children) {
    children = v.children.filter(v => v.isButton !== 1).map(m => {
      return setRouteItem(m)
    })
  }
  return {
    path: v.path,
    name: v.title || '',
    component: pageComponents[v.title] || pageComponents.Layout,
    redirect: children?.[0]?.path || null,
    meta: { title: v.name || '', icon: v.icon || '' },
    hidden: Number(v?.hidden) === 1, // 1-隐藏 2-显示
    children: children,
    alwaysShow: !!(children && children.length === 1) // 只有一个子路由时 防止子路由变成1级菜单
  }
}

function hasPermission(route, paths) {
  const path = route.path
  if (path === '*') { // grant * to match 404
    return true
  } else if (path) { // validate whether is an assessible route
    return paths.includes(path)
  } else {
    return false
  }
}

/**
 * Filter asynchronous routing tables by recursion
 * @param routes asyncRoutes
 * @param roles
 */
export function filterAsyncRoutes(routes, paths) {
  const res = []
  if (!routes) return res
  routes.forEach(route => {
    const tmp = { ...route }
    if (hasPermission(tmp, paths)) {
      if (tmp.children) {
        // add 1st level route which doesn't have sub-route, it has only one children in routes definintion
        if (tmp.children.length === 1) {
          if (tmp.path === '/' + tmp.children.path) res.push(tmp.children)
        }
      }
      res.push(tmp)
    }
  })
  return res
}

const state = {
  isRefresh: true, // 是否刷新页面
  routes: [],
  addRoutes: [],
  menuList: JSON.parse(localStorage.getItem('meun_list') || '[]'),
  roleMenuList: JSON.parse(localStorage.getItem('role_meun_list') || '[]'),
  permissionButtons: JSON.parse(localStorage.getItem('permission_buttons') || '[]'),
  currentMenuList: JSON.parse(localStorage.getItem('current_menu_list') || '[]'),
  currentMenus: JSON.parse(localStorage.getItem('current_menus') || '[]')
}

const mutations = {
  SET_ISREFRESH: (state) => {
    state.isRefresh = false
  },
  SET_ROUTES: (state, routes) => {
    state.addRoutes = routes
    state.routes = ''
    state.routes = constantRoutes.concat(routes)
  },
  SET_MENU_LIST: (state, menuList) => {
    state.menuList = menuList
    localStorage.setItem('meun_list', JSON.stringify(menuList))
  },
  SET_ROLE_MENU_LIST: (state, roleMenuList) => {
    state.roleMenuList = roleMenuList
    localStorage.setItem('role_meun_list', JSON.stringify(roleMenuList))
  },
  SET_ROLE_BUTTON_LIST: (state, permissionButtons) => {
    state.permissionButtons = permissionButtons
    localStorage.setItem('permission_buttons', JSON.stringify(permissionButtons))
  },
  SET_DYNAMIC_ROUTING: (state, dynamicRoutes) => {
    state.currentMenuList = [..._.cloneDeep(dynamicRoutes), ..._.cloneDeep(constantRoutes)]
    router.options.routes = state.currentMenuList
    localStorage.setItem('current_menu_list', JSON.stringify(state.currentMenuList))
  },
  SET_CURRENT_MENUS(state, menus) {
    state.currentMenus = menus
    localStorage.setItem('current_menus', JSON.stringify(state.currentMenus))
  }
}

const actions = {
  generateRoutes({ commit }, paths) {
    return new Promise(resolve => {
      const accessedRoutes = filterAsyncRoutes(asyncRoutes, paths)
      commit('SET_ROUTES', accessedRoutes)
      // to reset router because the bug of VUE router, otherwise it will prompt duplicated routes once reload
      resetRouter()
      // to add routes into VUE, then all of menus can be rendered in sidebar
      router.addRoutes(state.routes)
      // to add dynamic routes into route table, meanwhile along with constant routes
      router.options.routes = state.routes
      resolve(accessedRoutes)
    })
  },
  setMenuList({ commit }, menuList) {
    commit('SET_MENU_LIST', menuList)
  },
  setRoleMenuList({ commit }, roleMenuList) {
    commit('SET_ROLE_MENU_LIST', roleMenuList)
  },
  setRoleButtonList({ commit }, permissionButtons) {
    commit('SET_ROLE_BUTTON_LIST', permissionButtons)
  },
  setDynamicRouting({ commit }, menus) {
    const menuList = menus.map(v => {
      const routeItem = setRouteItem(v)
      return routeItem
    })
    const dynamicRoutes = menuList.filter(v => v.path !== '/')
    router.addRoutes(dynamicRoutes)
    commit('SET_DYNAMIC_ROUTING', dynamicRoutes)
  },
  setCurrentMenus({ commit }, menus) {
    commit('SET_CURRENT_MENUS', menus)
  },
  setRefreshStatus({ commit }) {
    commit('SET_ISREFRESH')
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
