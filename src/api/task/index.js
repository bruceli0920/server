import request from '@/utils/request'

// 获取实训任务列表
export function getTaskList(params) {
  return request({
    url: `/training/selectTrainingList`,
    method: 'get',
    params
  })
}
// 新增实训任务
export function addTask(data) {
  return request({
    url: `/training/addTraining`,
    method: 'post',
    data
  })
}
// 编辑实训任务
export function updateTask(data) {
  return request({
    url: `/training/updateTraining`,
    method: 'post',
    data
  })
}
// 删除实训任务
export function deleteTask(params) {
  return request({
    url: `/training/deteleDraft`,
    method: 'get',
    params
  })
}
// 课题发布接口
export function releaseTopic(data) {
  return request({
    url: `/topic/releaseauditing`,
    method: 'post',
    data
  })
}

// 活动人员配置
export function traineesStaffing(params) {
  return request({
    url: `/trainees/topicTrainees`,
    method: 'get',
    params
  })
}
// 新增题目
export function addQuestions(data) {
  return request({
    url: `/questions/insertQuestions`,
    method: 'post',
    data
  })
}
// 修改题目
export function updateQuestions(data) {
  return request({
    url: `/questions/updateQuestions`,
    method: 'post',
    data
  })
}
// 根据场景查询题目
export function queryQuestionByScene(params) {
  return request({
    url: `/questions/queryQuestions`,
    method: 'get',
    params
  })
}
// 题目配置--删除题目
export function deleteQuestions(params) {
  return request({
    url: `/questions/deleteQuestions`,
    method: 'get',
    params
  })
}

// 查询环境配置
export function selectSupports(params) {
  return request({
    url: `/trainingSupport/selectSupports`,
    method: 'get',
    params
  })
}

// 删除环境配置
export function deleteSupports(params) {
  return request({
    url: `/trainingSupport/deleteSupports`,
    method: 'get',
    params
  })
}
// 新增环境配置
export function addSupports(data) {
  return request({
    url: `/trainingSupport/addSupports`,
    method: 'post',
    data
  })
}
// 修改环境配置
export function updateSupports(data) {
  return request({
    url: `/trainingSupport/updateSupports`,
    method: 'post',
    data
  })
}
// 保存环境配置
export function saveSupports(params) {
  return request({
    url: `/trainingSupport/saveTrainees`,
    method: 'get',
    params
  })
}
// 获取评委选项
export function getRatingPerson(params) {
  return request({
    url: `/users/queryJudges`,
    method: 'get',
    params
  })
}

// 人员配置状态扭转
export function confirmTraining(params) {
  return request({
    url: `/training/confirmTraining`,
    method: 'get',
    params
  })
}

// 查询观赛列表
export function getCourtList(params) {
  return request({
    url: `/observation/queryAllUserList`,
    method: 'get',
    params
  })
}

// 查询观赛台可选课题
export function getCourtTopics(params) {
  return request({
    url: `/observation/queryTopics`,
    method: 'get',
    params
  })
}
// 查询观赛台实训人员实训详情
export function queryUserCourtDetail(params) {
  return request({
    url: `/observation/queryAllUserInfo`,
    method: 'get',
    params
  })
}

// 活动人员模板下载
export function activityPersonnelTemplate(params) {
  return request({
    url: `/trainees/exportTrainees`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}
// 活动人员导出 /trainees/exportTraineesAccount?trainingId=116
export function activityPersonnelExport(params) {
  return request({
    url: `/trainees/exportTraineesAccount`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}
// 活动人员批量导入
export function batchAddActivityPersonnel(data) {
  return request({
    url: `/trainees/importTrainees`,
    method: 'post',
    data
  })
}

// 课题配置-移除活动人员
export function removeActivityPersonnel(params) {
  return request({
    url: `/trainingSupport/removeSupports`,
    method: 'get',
    params
  })
}

// 课题配置信息确认 cloud/topic/topicconfigsubmit
export function topicconfigsubmit(data) {
  return request({
    url: `/topic/topicconfigsubmit`,
    method: 'post',
    data
  })
}
// 模糊查询人员-单位和姓名
export function selectTraineesFormUser(params) {
  return request({
    url: `/trainees/selectTraineesFormUser`,
    method: 'get',
    params
  })
}

// 题目模板导出
export function exportQuestionTemplate() {
  return request({
    url: `/questions/exportTemplate`,
    method: 'get',
    responseType: 'blob'
  })
}
// 题目批量导入
export function importQuestions(data) {
  return request({
    url: `/questions/importQuestions `,
    method: 'post',
    data
  })
}

// 环境信息模板导出 /cloud/trainingSupport/exportTrainingSupport?trainingId=1&topicId=1 导出环境信息 get请求，注意，模板中的账号和密码不能全数字，要是全数字手动设置成文本格式
export function exportTrainingSupport(params) {
  return request({
    url: `/trainingSupport/exportTrainingSupport`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

// 环境信息批量导入 /cloud/trainingSupport/importTraineesSupport    参数 file=
export function importTraineesSupport(data) {
  return request({
    url: `/trainingSupport/importTraineesSupport`,
    method: 'post',
    data
  })
}

// 查询用户环境信息 -- trainingSupport/selectSuppoutUsers
export function selectSuppoutUsers(params) {
  return request({
    url: `/trainingSupport/selectSuppoutUsers`,
    method: 'get',
    params
  })
}

// 培训资料上传 data = {
//   df:C:\Users\4621223471\Downloads\考试答案[79, 80].pdf （pdf路径）
//   trainingId:1   （活动id  int类型）
//   topicId:1   （课题id  int类型）
//   userName:yyy   （上传人的名称  String类型）
// }
export function uploadTrainFiles(data) {
  return request({
    url: `/file/upload`,
    method: 'post',
    data
  })
}

// 培训资料下载 data = { filePath: 'https://sxy-n-cs-oss-001.oss-cn-nanjing-nrwyy-d01-a.ops.sgepri.sgcc.com.cn/name.pdf', flag: true-在线预览，false下载}
export function downloadTrainFiles(data) {
  const requestData = {
    url: `/file/downOSSFile `,
    method: 'post',
    data,
    responseType: 'blob'
  }
  // if (!data.flag) {
  //   requestData.responseType = 'blob'
  // }
  // requestData.responseType = 'blob'
  return request(requestData)
}

// 培训资料删除 data = { fileName: 'mm.pdf', topicId: '课题id' }
export function deleteTrainFiles(data) {
  return request({
    url: `/file/deleteFiles `,
    method: 'post',
    data
  })
}
// 大屏指标详情查询
export function queryIndexApi(params) {
  return request({
    url: `/observation/queryIndexData`,
    method: 'get',
    params
  })
}
// 获取服务器当前时间
export function getServerCurrentTime() {
  return request({
    url: `/trainingconsole/getCurrentTime`,
    method: 'get'
  })
}

// 批量导入题目模板导出 /questions/exportQuestionTemplate?topicId=402
export function batchExportQuestionTemplate(params) {
  return request({
    url: `/questions/exportQuestionTemplate`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

// 批量导入题目 /questions/importAllSceneQuestions
export function importAllSceneQuestions(data) {
  return request({
    url: `/questions/importAllSceneQuestions`,
    method: 'post',
    data
  })
}

// 上传校验 /questions/checkImportAllSceneQuestions
export function checkImportAllSceneQuestions(data) {
  return request({
    url: `/questions/checkImportAllSceneQuestions`,
    method: 'post',
    data
  })
}
// 获取组织单位信息
export function queryUnitListApi() {
  return request({
    url: `/unitInformation/queryUnitList`,
    method: 'get'
  })
}
// 查询活动详情 localhost:8090/cloud/training/queryActivityById?id=273
export function queryActivityByIdApi(params) {
  return request({
    url: `/training/queryActivityById`,
    method: 'get',
    params
  })
}

// 查询活动详情 trainees/generate
export function generateApi(data) {
  return request({
    url: `/trainees/generate`,
    method: 'post',
    data
  })
}
