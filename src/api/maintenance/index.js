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
  },

  // 新增-检修平台版本
  addMaintenanceVersion(data) {
    return request({
      url: '/maintenanceVersion/insertMaintenanceVersion',
      method: 'POST',
      data
    })
  },
  // 删除-检修平台版本
  deleteMaintenanceVersion(params) {
    return request({
      url: `/maintenanceVersion/deleteMaintenanceVersion`,
      method: 'get',
      params
    })
  },
  // 修改-检修平台版本
  updateMaintenanceVersion(data) {
    return request({
      url: '/maintenanceVersion/updateMaintenanceVersion',
      method: 'POST',
      data
    })
  },
  // 查询-检修平台版本
  maintenanceVersionList(params) {
    return request({
      url: '/maintenanceVersion/pageMaintenanceVersion',
      method: 'get',
      params
    })
  },
  // 查询-云平台平台版本列表
  platformVersionList(params) {
    return request({
      url: '/maintenanceVersion/selectPlatformVersion',
      method: 'get',
      params
    })
  },
  // 新增云平台版本
  insertCloudVersion(data) {
    return request({
      url: '/maintenanceVersion/insertCloudVersion',
      method: 'POST',
      data
    })
  },
  // 删除云平台组件版本
  deleteComponent(params) {
    return request({
      url: '/maintenanceVersion/deleteComponent',
      method: 'get',
      params
    })
  },
  // 删除云平台组件版本
  selectComponentInfo(data) {
    return request({
      url: '/maintenanceVersion/selectComponentInfo',
      method: 'post',
      data
    })
  }
}
