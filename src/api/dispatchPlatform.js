import request from "@/utils/request";



export function getDispatchTrainingList(params) {
  return request({
    url: `/dispatch/dispatchTrainingList`,
    method: "get",
    params,
  });
}

// 2.调度详情 get
// http://localhost:8090/cloud/dispatch/dispatchDetails 
// 3.调度任务实训人员列表 get
// http://localhost:8090/cloud/dispatch/{trainingId}/dispatchTraineesList
// 4.调度任务调度角色列表 get
// http://localhost:8090/cloud/dispatch/dispatcherList
// 5.保障人员列表 get
// http://localhost:8090/cloud/dispatch/guaranteeList
// 6.调度任务调度角色对应可操作的节点 get
// http://localhost:8090/cloud/dispatch/{dispatcherType}/dispatcherRoleList
// 7.调度任务选择实训用户 post
// http://localhost:8090/cloud/dispatch/updateTrainees
// 8.调度任务节点状态修改 post
// http://localhost:8090/cloud/dispatch/updateNodeStatus

// 2.调度详情 get
export function getDispatchDetails(data) {
  return request({
    url: `/dispatch/dispatchDetails`,
    method: "post",
    data,
  });
}

// 3.调度任务实训人员列表 get
export function getDispatchTraineesList(trainingId) {
  return request({
    url: `/dispatch/${trainingId}/dispatchTraineesList`,
    method: "get",

  });
}




// 4.调度任务调度角色列表 get
export function getDispatcherList(params) {
  return request({
    url: `dispatch/dispatcherList`,
    method: "get",
    params,
  });
}

// 5.保障人员列表 get
// http://localhost:8090/cloud/dispatch/guaranteeList

export function getGuaranteeList(params) {
  return request({
    url: `dispatch/guaranteeList`,
    method: "get",
    params,
  });
}


// 6.调度任务调度角色对应可操作的节点 get
// http://localhost:8090/cloud

export function getDispatcherRoleList(dispatcherType) {
  return request({
    url: `/dispatch/${dispatcherType}/dispatcherRoleList`,
    method: "get",
  });
}


// 7.选择调度任务实训用户 post

export function updateTrainees(data) {
  return request({
    url: `/dispatch/updateTrainees`,
    method: "post",
    data
  });
}
// 8.调度任务节点状态修改 post
// http://localhost:8090/cloud/dispatch/updateNodeStatus

export function updateNodeStatus(data) {
  return request({
    url: `/dispatch/updateNodeStatus`,
    method: "post",
    data
  });
}

export function bindingRole(data) {
  return request({
    url: `/dispatch/bindingRole`,
    method: "post",
    data
  });
}
// http://localhost:8090/cloud/dispatch/bindingRole