// 实训服务大厅路由
import Layout from '@/layout'
import Building from '@/views/error/building.vue'

const routeItems = [
    {
        path: '/sxtjfx',
        component: Layout,
        redirect: '/sxtjfx/sxrwfx',
        name: 'sxtjfx',
        meta: { title: '实训统计分析', icon: 'home' },
        children: [
          {
            path: 'sxrwfx',
            component: Building,
            name: 'sxrwfx',
            meta: { title: '实训任务分析', icon: 'home' }
          },
          {
            path: 'sxktfx',
            component: Building,
            name: 'sxktfx',
            meta: { title: '实训课题分析', icon: 'home' }
          },
          {
            path: 'sxryfx',
            component: Building,
            name: 'sxryfx',
            meta: { title: '实训人员分析', icon: 'home' }
          }
        ]
    },
]
export default routeItems