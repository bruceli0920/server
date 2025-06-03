import request from '@/utils/request'

export function findAllEndPublicTraining(params) {
  return request({
    url: `/scoringtable/findAllEndPublicTraining`,
    method: 'get',
    params
  })
}

// export function auditActivity(data) {
//   return request({
//     url: "/training/updateTrainingStatus",
//     method: "post",
//     data,
//   });
// }

export function findAllTrainerPointList(trainingId) {
  return request({
    url: `/scoringtable/findAllTrainerPoint?trainingId=${trainingId}`,
    method: 'get'
  })
}

export function exportTrainingScore(params) {
  return request({
    // url:"/scoringtable/exportTrainingScore",
    url: `/scoringtable/exportTrainingScore`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

// 成效分析接口
export function getEffectivenessAnalysisDetail() {
  return request({
    url: `/trainingStatistics/effectivenessAnalysis`,
    method: 'get'
  })
}

// 成效分析活动列表
export function getEffectivenessTrainings() {
  return request({
    url: `/trainingStatistics/effectivenessTrainings`,
    method: 'get'
  })
}
// 成效分析活动详情
export function getEffectivenessTrainingDetail(params) {
  return request({
    url: `/trainingStatistics/effectivenessTrainingDetail`,
    method: 'get',
    params
  })
}

// 成效分析课题列表 /trainingStatistics/effectivenessTopics?trainingId=248
export function getEffectivenessTopics(params) {
  return request({
    url: `/trainingStatistics/effectivenessTopics`,
    method: 'get',
    params
  })
}

// trainingStatistics/exportEffectivenessTopic
export function exportEffectivenessTopic(data) {
  return request({
    url: `/trainingStatistics/exportEffectivenessTopic`,
    method: 'post',
    data,
    responseType: 'blob'
  })
}
