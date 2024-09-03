import request from '@/utils/request';


// 获取仓库列表
export function httpLogList(data) {
  return request({
    url: '/oplog/query',
    method: 'POST',
    data
  })
}

//用户列表（操作人筛选）
export function httpUserList(data) {
  return request({
    url: 'user/qryUserList',
    method: 'POST',
    data
  })
}

//导出仓库列表
export function httpExporLogList(data) {
    return request({
      url: '/oplog/export',
      method: 'POST',
      data,
      responseType: "blob"
    })
}

