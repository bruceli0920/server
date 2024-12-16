import request from '@/utils/request'

export default {
  // 新增-检修验证类型
  addMaintenanceType(data) {
    return request({
      url: '/maintenanceType/insertMaintenanceType',
      method: 'POST',
      data
    })
  },
  // 删除-检修验证类型
  deleteMaintenanceType(params) {
    return request({
      url: `/maintenanceType/deleteMaintenanceType`,
      method: 'get',
      params
    })
  },
  // 修改-检修验证类型
  updateMaintenanceType(data) {
    return request({
      url: '/maintenanceType/updateMaintenanceType',
      method: 'POST',
      data
    })
  },
  // 查询-检修验证类型列表
  maintenanceTypeList(params) {
    return request({
      url: '/maintenanceType/pageMaintenanceType',
      method: 'get',
      params
    })
  }
}
