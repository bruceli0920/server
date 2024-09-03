// 实训任务管理路由
import Layout from '@/layout'
import Building from '@/views/error/building.vue'

const routeItems = [
    {
        path: '/topic',
        component: Layout,
        redirect: '/topic/xzsxhd',
        alwaysShow: true, // 只有一个子路由时 防止子路由变成1级菜单
        name: 'topic',
        meta: { title: '实训任务管理', icon: 'home' },
        children: [
            {
              path: 'xzsxhd',
              name: 'xzsxhd',
              component: () => import('@/views/task/index.vue'),
              meta: { title: '我的实训任务', icon: 'assets' }
            },
            {
              path: 'sxhdsp',
              name: 'sxhdsp',
              component: () => import('@/views/task/activities-approval/index.vue'),
              meta: { title: '实训活动审批', icon: 'assets' }
            },
            {
              path: 'sxrwpz',
              name: 'sxrwpz',
              component: () => import('@/views/task/task-config/index.vue'),
              meta: { title: '实训活动配置', icon: 'assets' }
            },
            {
              path: 'sxrwjl',
              name: 'sxrwjl',
              component: () => import('@/views/task/task-record.vue'),
              meta: { title: '实训任务记录', icon: 'assets' }
            },
            {
              path: 'sxfcgl',
              name: 'sxfcgl',
              component: Building,
              meta: { title: '实训风采管理', icon: 'assets' },
              children: [
                {
                  path: 'tjhdfc',
                  name: 'tjhdfc',
                  component: Building,
                  meta: { title: '添加活动风采', icon: 'assets' },
                },
                {
                  path: 'hdfcsp',
                  name: 'hdfcsp',
                  component: Building,
                  meta: { title: '活动风采审批', icon: 'assets' },
                },
              ]
            }
        ]
    },
]
export default routeItems