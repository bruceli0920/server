import request from '@/utils/request'

export function getOperateConsoleList(params) {
  return request({
    url: `/operationConsole/queryOperationConsole`,
    method: 'get',
    params
  })
}

export function getOperateConsoleDetail(params) {
  return request({
    url: `/operationConsole/queryOperationConsoleDetail`,
    method: 'get',
    params
  })
}

// 开始考试
export function changeExamStatus(params) {
  return request({
    url: `/operationConsole/changeExamStatus`,
    method: 'get',
    params
  })
}

// 保存
export function updateExamContent(data) {
  return request({
    url: `/operationConsole/updateExamContent`,
    method: 'post',
    data
  })
}

export function submitExamContent(data) {
  return request({
    url: `/operationConsole/submitExam`,
    method: 'post',
    data
  })
}
// 实训状态
export function fetchtrainingstatuslist(data) {
  return request({
    url: `/trainingconsole/trainingstatuslist`,
    method: 'post',
    data
  })
}

// 结束考试

export function updateTraineesStatus(data) {
  return request({
    url: `/trainingconsole/updatetraineesstatus`,
    method: 'post',
    data
  })
}

// /observation/queryPracticeStatus?trainingId=19&topicId=21&userId=52

// 获取是否可以跳转大屏的状态

export function queryPracticeStatus(params) {
  return request({
    url: `/observation/queryPracticeStatus`,
    method: 'get',
    params
  })
}

// 获取是否可以跳转大屏积分台的状态

export function queryPracticeStatusToPft(trainingId) {
  return request({
    url: `/scoringtable/${trainingId}/jumpornot`,
    method: 'get'
  })
}
// 故障注入-操作台详情信息
export function queryDrillMonitorDetail(drillId) {
  return request({
    url: `/operationConsole/${drillId}/drillMonitorDetail`,
    method: 'get'
  })
}
// 故障注入-操作台确认操作
export function addSchedule(data) {
  return request({
    url: `/operationConsole/addSchedule`,
    method: 'post',
    data
  })
}

// 培训详情
export function queryTrainDetail(params) {
  return request({
    url: `/operationConsole/queryTrainDetail`,
    method: 'get',
    params
  })
}

export function downOSSFile(data) {
  return request({
    url: `/file/downOSSFile`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

// ocalhost:8090/cloud/operationConsole/completeTrain?userId=149&topicId=158完成培训

export function completeTrain(params) {
  return request({
    url: `/operationConsole/completeTrain`,
    method: 'get',
    params
  })
}

// topicId-课题id drillId-演练id
export function bindingDrillIdApi(params) {
  return request({
    url: `/trainingconsole/${params.topicId || ''}/${params.drillId || ''}/bindingDrillId`,
    method: 'get'
  })
}
// 获取当前人员考试试卷状态
export function getTestStatus(params) {
  return request({
    url: `/operationConsole/checkCanInto`,
    method: 'get',
    params
  })
}

// 获取课题时间信息
export function getExamTimeApi(params) {
  return request({
    url: `/operationConsole/${params.trainingId || ''}/${params.topicId || ''}/${params.userId || ''}/getExamTime`,
    method: 'get'
  })
}
