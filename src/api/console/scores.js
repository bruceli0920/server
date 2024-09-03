import request from "@/utils/request";

export function getScoringtables(params) {
  return request({
    url: `/scoringtable/queryScoringtables`,
    method: "get",
    params,
  });
}

// ?userId=24&roleId=15&pageNum=1&pageSize=10 」

export function getOperateConsoleDetail(params) {
  return request({
    url: `/operationConsole/queryOperationConsoleDetail`,
    method: "get",
    params,
  });
}

// 开始考试
export function changeExamStatus(params) {
  return request({
    url: `/operationConsole/changeExamStatus`,
    method: "get",
    params,
  });
}

// 保存与提交
export function updateExamContent(data) {
  return request({
    url: `/operationConsole/updateExamContent`,
    method: "post",
    data,
  });
}
// 实训状态
export function fetchtrainingstatuslist(data) {
  return request({
    url: `/trainingconsole/trainingstatuslist`,
    method: "post",
    data,
  });
}


//结束考试


export function updateTraineesStatus(data) {
  return request({
    url: `/trainingconsole/updatetraineesstatus`,
    method: "post",
    data,
  });
}

// /observation/queryPracticeStatus?trainingId=19&topicId=21&userId=52

// 获取是否可以跳转大屏的状态

export function queryPracticeStatus(params) {
  return request({
    url: `/observation/queryPracticeStatus`,
    method: "get",
    params,
  });
}

// 获取是否可以跳转大屏积分台的状态

export function queryPracticeStatusToPft(trainingId) {
  return request({
    url: `/scoringtable/${trainingId}/jumpornot`,
    method: "get",
  });
}







