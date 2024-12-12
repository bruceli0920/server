import LayoutNo from '@/layout/no-menu-layout'
import Building from '@/views/error/building.vue' // 建设中

const routeItems = [
    {
        path: '/nomenubackend',
        component: LayoutNo,
        redirect: '/nomenubackend/configInfo',
        meta: { title: '管理后台无菜单' },
        hidden: true,
        children: [
          {
            path: 'configInfo',
            name: 'configInfo',
            component: () => import('@/views/topic/subject/configInfo'),
            meta: { title: '课题信息配置', icon: 'home' },
            hidden: true
          },
          {
            path: 'rwsp',
            name: 'rwsp',
            component: () => import('@/views/task/activities-manage/index.vue'),
            meta: { title: '任务审批', icon: 'assets' },
            hidden: true
          },
          {
            path: 'rysh',
            name: 'rysh',
            component: () => import('@/views/task/task-config/personnel-review.vue'),
            meta: { title: '人员审核', icon: 'assets' },
            hidden: true
          },
          {
            path: 'rypz',
            name: 'rypz',
            component: () => import('@/views/task/task-config/personnel-config.vue'),
            meta: { title: '人员配置', icon: 'assets' },
            hidden: true
          },
          {
            path: 'sct',
            name: 'sct',
            component: () => import('@/views/service-hall/practical-training/operation-consoledetail/index.vue'),
            meta: { title: '实操台', icon: 'assets' },
            hidden: true
          },
          {
            path: 'pfym',
            name: 'pfym',
            component: () => import('@/views/service-hall/practical-training/scoring-console/scoringDetail.vue'),
            meta: { title: '评分页面', icon: 'assets' },
            hidden: true
          },
          {
            path: 'maintenanceQuestion',
            name: 'maintenanceQuestion',
            component: () => import('@/views/maintenance/question/index.vue'),
            meta: { title: '检修任务页面', icon: 'assets' },
            hidden: true
          },
          {
            path: 'maintenanceProgress',
            name: 'maintenanceProgress',
            component: () => import('@/views/maintenance/progress/index.vue'),
            meta: { title: '检修任务进展', icon: 'assets' },
            hidden: true
          },
          
        ]
    },
]
export default routeItems