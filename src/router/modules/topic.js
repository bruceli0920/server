// 实训课题管理路由
import Layout from '@/layout'
import Building from '@/views/error/building.vue'

const routeItems = [
    {
        path: '/sxktgl',
        component: Layout,
        redirect: '/sxktgl/ktflgl',
        name: 'sxktgl',
        meta: { title: '实训课题管理', icon: 'home' },
        children: [
            {
                path: 'sxsy',
                component: () => import('@/views/topic/experiment/index'),
                name: 'sxsy',
                meta: { title: '实训实验', icon: 'home' }
            },
            {
                path: 'ktflgl',
                component: () => import('@/views/topic/subject/index'),
                name: 'ktflgl',
                meta: { title: '课题分类管理', icon: 'home' }
            },
            {
                path: 'xzsxkt',
                component: () => import('@/views/topic/subject/addSubject'),
                name: 'xzsxkt',
                meta: { title: '新增实训课题', icon: 'home' }
            },
            {
                path: 'ktpzgl',
                component: () => import('@/views/topic/subject/configuration'),
                name: 'ktpzgl',
                meta: { title: '课题配置管理', icon: 'home' }
            },
            {
                path: 'ktfbgl',
                component: () => import('@/views/topic/subject/release'),
                name: 'ktfbgl',
                meta: { title: '课题发布管理', icon: 'home' }
            }
        ]
    },
]
export default routeItems