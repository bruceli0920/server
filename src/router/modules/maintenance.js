//检修验证管理路由
import Layout from "@/layout";
// import Building from '@/views/error/building.vue' // 建设中
const routeItems = [
  {
    path: "/maintenance",
    component: Layout,
    redirect: "/maintenance/maintenanceHistory",
    alwaysShow: true,
    name: "maintenance",
    meta: { title: "检修验证配置" },
    children: [
      {
        path: "maintenanceType",
        component: () => import("@/views/maintenance/maintenancetype"),
        name: "maintenanceType",
        meta: { title: "检修验证类型", icon: "home" },
      },
      {
        path: "maintenanceHistory",
        component: () => import("@/views/maintenance/index"),
        name: "maintenanceHistory",
        meta: { title: "检修历史记录", icon: "home" },
      },
      {
        path: "maintenanceTask",
        component: () => import("@/views/maintenance/maintenancetask"),
        name: "maintenanceTask",
        meta: { title: "检修验证任务", icon: "home" },
      },
      // {
      //   path: "maintenanceQuestion",
      //   component: () => import("@/views/maintenance/question/index"),
      //   name: "maintenanceQuestion",
      //   meta: { title: "检修验证问题", icon: "home" },
      // },
    ],
  },
];
export default routeItems;
