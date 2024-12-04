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
    ],
  },
];
export default routeItems;
