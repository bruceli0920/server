// 实训服务大厅路由
import Layout from '@/layout'
import Building from '@/views/error/building.vue'
import LayoutSkip from '@/layout/no-menu-skip' // 公共页面跳转

const routeItems = [
    {
        path: '/sxfwdt',
        component: Layout,
        redirect: '/sxfwdt/wdsx',
        name: 'sxfwdt',
        meta: { title: '实训服务大厅', icon: 'home' },
        children: [
        {
            path: 'wdsx',
            component: LayoutSkip,
            name: 'wdsx',
            meta: { title: '我的实训', icon: 'home' },
            children: [
                {
                    path: 'sxkzt',
                    component: () => import('@/views/service-hall/practical-training/training-console'),
                    name: 'sxkzt',
                    meta: { title: '实训控制台', icon: 'home' },
                },
                {
                    path: 'sxczt',
                    component: () => import('@/views/service-hall/practical-training/operation-consoledetail/index.vue'),
                    name: 'sxczt',
                    meta: { title: '实训操作台', icon: 'home' },
                },
                {
                    path: 'sxpft',
                    component: () => import('@/views/service-hall/practical-training/scoring-console/index.vue'),
                    name: 'sxczt',
                    meta: { title: '实训评分台', icon: 'home' },
                }
            ]
        },
        {
            path: 'sxpf',
            component: Building,
            name: 'sxpf',
            meta: { title: '实训评分', icon: 'home' }
        },
        {
            path: 'sxhg',
            component: Building,
            name: 'sxhg',
            meta: { title: '实训回顾', icon: 'home' },
            children: [
            {
                path: 'ckcj',
                component: Building,
                name: 'ckcj',
                meta: { title: '查看成绩', icon: 'home' },
            },
            {
                path: 'sxsp',
                component: Building,
                name: 'sxsp',
                meta: { title: '实训视频', icon: 'home' },
            }
            ]
        }
        ]
    },
    {
        path: '/sxgst',
        component: () => import('@/views/practical-training-review/index.vue'),
        name: 'sxgst',
        meta: { title: '实训观赛台', icon: 'home' }
    },
]
export default routeItems