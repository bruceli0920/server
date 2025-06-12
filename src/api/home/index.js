import request from '@/utils/request'

// 查询公司编码
export function queryCompanyCode() {
  return request({
    url: `/unitInformation/selectUnitInformation`,
    method: 'get'
  })
}

// 活动报名
export function addTrainessApi(data) {
  return request({
    url: `/trainees/addTrainess`,
    method: 'post',
    data
  })
}
// 修改活动报名信息
export function updateTrainessApi(data) {
  return request({
    url: `/trainees/updateTrainees`,
    method: 'post',
    data
  })
}

// 活动列表查询
export function listTrainessApi(params) {
  return request({
    url: `/training/selectTraining`,
    method: 'get',
    params
  })
}
// 活动详情查询
export function detailTrainessApi(params) {
  return request({
    url: `/training/selectTrainingInfo`,
    method: 'get',
    params
  })
}

// 活动报名
export function addJudeApi(data) {
  return request({
    url: `/trainees/addJudge`,
    method: 'post',
    data
  })
}

// 实训任务台列表查询
export function queryActivitiesApi(params) {
  return request({
    url: `/training/queryActivities`,
    method: 'get',
    params
  })
}

// 实训任务台报名实训活动
export function enterActivityApi(params) {
  return request({
    url: `/training/enterActivity`,
    method: 'get',
    params
  })
}

