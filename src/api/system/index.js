import request from '@/utils/request'

// 查询公司编码
export function getMenuTree() {
  return request({
    url: `/menu/menuTree`,
    method: 'get'
  })
}
// 新增菜单
export function addMenu(data) {
  return request({
    url: `/menu/insertMenu`,
    method: 'post',
    data
  })
}
// 修改菜单
export function updateMenu(data) {
  return request({
    url: `/menu/updateMenu`,
    method: 'post',
    data
  })
}
// 删除菜单
export function deleteMenu(params) {
  return request({
    url: `/menu/deleteMenu`,
    method: 'get',
    params
  })
}
