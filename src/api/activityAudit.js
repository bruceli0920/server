import request from "@/utils/request";

// export function getActivitiesList({
//   roleId,
//   trainingUnitCode,
//   pageNum = 1,
//   pageSize = 10,
//   status='',
//   flag = 2, name=''
// }) {
//   return request({
//     // url:`/training/selectTrainingList?roleId=13&trainingUnitCode=1001&status=&pageNum=1&pageSize=10&flag=2&name=`,
//     url: `/training/selectTrainingList?name=${name}&flag=${flag}&roleId=${roleId}&trainingUnitCode=${trainingUnitCode}&pageNum=${pageNum}&pageSize=${pageSize}&status=${status}`,
//     method: "get",
//   });
// }

export function getActivitiesList(params) {
  return request({
    url: `/training/selectTrainingList`,
    method: "get",
    params,
  });
}

export function auditActivity(data) {
  return request({
    url: "/training/updateTrainingStatus",
    method: "post",
    data,
  });
}

export function getActivityInfoById(id) {
  return request({
    url: `/training/selectTrainingInfo?id=${id}`,
    method: "get",
  });
}

