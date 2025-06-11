import Layout from '@/layout'
import LayoutNo from '@/layout/no-menu-layout' // 公共页面没有菜单
import LayoutSkip from '@/layout/no-menu-skip' // 公共页面跳转
import Building from '@/views/error/building.vue' // 建设中
import Error404 from '@/views/error/404' // 错误404
import NoPermission from '@/views/error/noPermission.vue' // 无权限
import Login from '@/views/login/login' // 登录页面
import Home from '@/views/home/index' // 门户首页
import ActivityList from '@/views/home/activity-list' // 活动列表
import ActivityDetail from '@/views/home/activity-detail' // 活动列表
import ConfigInfo from '@/views/topic/subject/configInfo' // 课题信息配置
import MyTask from '@/views/task/index.vue' // 我的实训任务
import ActivitiesApproval from '@/views/task/activities-approval/index.vue' // 实训活动审批
import TaskApprove from '@/views/task/activities-manage/index.vue' // 任务详情审批
import TaskConfig from '@/views/task/task-config/index.vue' // 实训活动配置
import TaskRecord from '@/views/task/task-record.vue' // 实训任务记录
import Subject from '@/views/topic/subject/index' // 课题分类管理
import AddSubject from '@/views/topic/subject/addSubject' // 新增实训课题
import ConfigurationSubject from '@/views/topic/subject/configuration' // 课题配置管理
import ReleaseSubject from '@/views/topic/subject/release' // 课题发布管理
import MenuManagement from '@/views/system-management/menu-management/index' // 菜单管理
import AccountManagement from '@/views/system-management/account-management/index' // 账号管理
import TenantAccount from '@/views/system-management/account-management/tenant-account' // 租户账号管理
import FortAccount from '@/views/system-management/account-management/fort-account' // 堡垒机账号管理
import SettingConfig from '@/views/system-management/account-management/setting-config' // 环境配置
import PlatformConfig from '@/views/system-management/account-management/platform-config' // 系统平台配置
import RolesManagement from '@/views/system-management/roles-management/index' // 角色管理
import PeopleManagement from '@/views/system-management/people-management/index.vue' // 人员管理
import PersonnelReview from '@/views/task/task-config/personnel-review.vue' // 人员审核
import PersonnelConfig from '@/views/task/task-config/personnel-config.vue' // 人员配置
import TrainingConsole from '@/views/service-hall/practical-training/training-console/index.vue' // 实训控制台
import OperationConsole from '@/views/service-hall/practical-training/operation-console/index.vue' // 实训操作台
import ScoringConsole from '@/views/service-hall/practical-training/scoring-console/index.vue' // 实训评分台
import ScoringDetail from '@/views/service-hall/practical-training/scoring-console/scoringDetail.vue' // 实训评分台
import TrainingTaskRecord from '@/views/service-hall/practical-lookback/trainingTaskRecord.vue' // 实训任务记录详情页
import OperationConsoleDetail from '@/views/service-hall/practical-training/operation-consoledetail/index.vue' // 实操台
import PracticalTrainingReview from '@/views/practical-training-review/index.vue' // 实训观赛台大屏
import TrainingConsoleList from '@/views/service-hall/practical-training/training-console-list/index.vue' // 控制台列表
import Experiment from '@/views/topic/experiment/index.vue' // 实训实验
import ScoringConsoleList from '@/views/service-hall/practical-training/taskscore-console/index.vue' // 实训评分台-新
import MaintenanceHistory from '@/views/maintenance/index.vue' // 检修历史记录
import MaintenanceType from '@/views/maintenance/maintenancetype.vue' // 检修验证类型
import MaintenanceTask from '@/views/maintenance/maintenancetask' // 检修验证任务
import MaintenanceQuestion from '@/views/maintenance/question/index.vue' // 检修验证问题
import MaintenanceProgress from '@/views/maintenance/progress/index.vue' // 检修验证进展

import TaskRecordNew from '@/views/service-hall/practical-lookback/lookback-list/index.vue' // 实训任务回顾
import LookBackPersonDetails from '@/views/service-hall/practical-lookback/lookback-persondetails/index.vue' // 实训任务回顾-详情

import TrainDetail from '@/views/service-hall/practical-training/training-detail/index.vue' // 培训详情
import TaskAnalysis from '@/views/analysis/task-analysis/index.vue' // 培训详情

import DispatchPlatform from '@/views/dispatch-platform/index.vue' // 调度平台
import PracticalTrainingReviewList from '@/views/service-hall/spectator-stand/index.vue' // 观赛台-列表（观摩人员）

import DispatchPlatformList from '@/views/service-hall/practical-training/dispatch-platform-list/index.vue' // 控制台列表
import OperationHome from '@/views/topic/operationHome/index.vue' // 实操主页
import EffectAnalysis from '@/views/analysis/effect-analysis/index.vue' // 成效分析
import TaskPlatform from '@/views/service-hall/practical-training/task-platform/index.vue' // 实训任务台
export const pages = {
  Layout,
  LayoutNo,
  LayoutSkip,
  Building,
  Error404,
  NoPermission,
  Login,
  Home,
  ActivityList,
  ActivityDetail,
  ConfigInfo,
  MyTask,
  ActivitiesApproval,
  TaskConfig,
  TaskRecord,
  Subject,
  AddSubject,
  ConfigurationSubject,
  ReleaseSubject,
  MenuManagement,
  AccountManagement,
  TenantAccount,
  FortAccount,
  SettingConfig,
  PlatformConfig,
  RolesManagement,
  PeopleManagement,
  TaskApprove,
  PersonnelReview,
  PersonnelConfig,
  TrainingConsole,
  OperationConsole,
  ScoringConsole,
  ScoringDetail,
  TrainingTaskRecord,
  OperationConsoleDetail,
  PracticalTrainingReview,
  TrainingConsoleList,
  Experiment,
  ScoringConsoleList,
  TaskRecordNew,
  LookBackPersonDetails,
  TrainDetail,
  TaskAnalysis,
  DispatchPlatform,
  PracticalTrainingReviewList,
  DispatchPlatformList,
  MaintenanceHistory,
  MaintenanceType,
  MaintenanceTask,
  MaintenanceQuestion,
  MaintenanceProgress,
  OperationHome,
  EffectAnalysis,
  TaskPlatform
}
