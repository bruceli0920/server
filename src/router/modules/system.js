import Layout from '@/layout'
const routeItems = [
    {
        path: '/systemmanagement',
        component: Layout,
        redirect: '/systemmanagement/menumanagement',
        name: 'systemmanagement',
        meta: { title: '系统管理', icon: 'home' },
        children: [
          {
            path: 'menumanagement',
            name: 'menumanagement',
            component: () => import('@/views/system-management/menu-management/index'),
            meta: { title: '菜单管理', icon: 'assets', hideMenu: false }
          },
          {
            path: 'accountmanagement',
            name: 'accountmanagement',
            component: () => import('@/views/system-management/account-management/index'),
            redirect: '/systemmanagement/accountmanagement/tenantaccount',
            meta: { title: '账号管理', icon: 'assets', hideMenu: false },
            children: [
              {
                path: 'tenantaccount',
                name: 'tenantaccount',
                meta: { title: '租户账号管理', icon: 'assets', hideMenu: false },
                component: () => import('@/views/system-management/account-management/tenant-account')
              },
              {
                path: 'fortaccount',
                name: 'fortaccount',
                meta: { title: '堡垒机账号管理', icon: 'assets', hideMenu: false },
                component: () => import('@/views/system-management/account-management/fort-account')
              },
              {
                path: 'settingconfig',
                name: 'settingconfig',
                meta: { title: '环境配置', icon: 'assets', hideMenu: false },
                component: () => import('@/views/system-management/account-management/setting-config')
              },
              {
                path: 'platformconfig',
                name: 'platformconfig',
                meta: { title: '系统平台配置', icon: 'assets', hideMenu: false },
                component: () => import('@/views/system-management/account-management/platform-config')
              }
            ]
          },
          {
            path: 'rolesmanagement',
            name: 'rolesmanagement',
            component: () => import('@/views/system-management/roles-management/index'),
            meta: { title: '角色管理', icon: 'assets', hideMenu: false }
          }
        ]
    },
]
export default routeItems