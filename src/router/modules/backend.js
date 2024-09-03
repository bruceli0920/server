import Layout from '@/layout'
import Building from '@/views/error/building.vue' // 建设中
const routeItems = [
    {
        path: '/backend',
        component: Layout,
        redirect: '/backend/index',
        meta: { title: '管理后台' },
        hidden: true,
        children: [
          {
            path: 'index',
            name: 'index',
            component: Building,
            meta: { title: '首页', icon: 'home' },
            hidden: true
          },
          {
            path: 'configInfo',
            name: 'configInfo',
            component: () => import('@/views/topic/subject/configInfo'),
            meta: { title: '课题信息配置', icon: 'home' },
            hidden: true
          },
        ]
    },
]
export default routeItems