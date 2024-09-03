import request from "@/utils/request";

export function fetchRoleList(data) {
  // http://localhost:8090/cloud/role/queryAllRole
  return request({
    url: "role/queryAllRole",
    method: "get",
    // data,
  });
}

export function deleRoleItem(id) {
  return request({
    url: `/role/deleteRole?id=${id}`,
    method: "get",
  });
}

export function insertRole(data) {
  return request({
    url: "/role/insertRole",
    method: "post",
    data,
  });
}
export function updateRole(data) {
  return request({
    url: "/role/updateRole",
    method: "post",
    data,
  });
}
// 权限树的查询
//localhost:8090/cloud/menu/menuTree
export function getMnuTree() {
  return request({
    url: "/menu/menuTree",
    method: "get",
  });
}
