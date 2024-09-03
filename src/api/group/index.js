import request from "@/utils/request";

export default {
  //查询群组列表
  queryUserGroups(params) {
    return request({
      url: `/group/queryUserGroups?pageNum=${params}`,
      method: "get",
    });
  },
  // 查询所有的群组不分页
  queryGroups(params) {
    return request({
      url: `/group/queryGroups`,
      method: "get",
    });
  },
  //新建群组
  addUserGroup(data) {
    return request({
      url: "/group/addUserGroup",
      method: "POST",
      data,
    });
  },
  // 修改列表(修改组名和有效时间，新增修改人信息和修改的时间)
  updateUserGroup(data) {
    return request({
      url: "/group/updateUserGroup",
      method: "POST",
      data,
    });
  },

  //删除或者批量删除群组
  deleteUserGroup(data) {
    return request({
      url: `/group/deleteUserGroup?groupIds=${data}`,
      method: "POST",
      data,
    });
  },
  // 查看所有排期
  findAllSchedule(params) {
    return request({
      url: `/schedule/findAllSchedules`,
      method: "GET",
    });
  },

  // 查询组织下的用户信息
  queryUserInfo(groupId, params) {
    return request({
      url: `/user/queryUserInfo?groupId=${groupId}&pageNum=${params}`,
      method: "GET",
    });
  },
  //根据群组查人员角色
  queryUserInfoByRole(groupId, params) {
    return request({
      url: `/user/queryUserInfoByRole?groupId=${groupId}&roleId=${params}`,
      method: "GET",
    });
  },
  // 查询所有角色信息
  findAllRole(params) {
    return request({
      url: `/user_role/findAllRole?pageNum=${params}`,
      method: "GET",
    });
  },
  // 修改角色的权限信息
  updateUserRole(params, data) {
    return request({
      url: `/user/updateUserRole?id=${params}`,
      method: "POST",
      data,
    });
  },
  // 新建组织下的用户
  addUserAccount(groupId, data) {
    return request({
      url: `/user/addUserAccount?groupId=${groupId}`,
      method: "POST",
      data,
    });
  },

  // 环境释放
  releasetenant(params) {
    return request({
      url: "/user/releasetenant",
      method: "POST",
      params,
    });
  },

  // 删除角色
  deleteUser(params) {
    return request({
      url: "/user/deleteUser",
      method: "POST",
      params,
    });
  },
  // isc获取token
  checkLogin(data) {
    return request({
      url: `/user/check_login?ticket=${data.ticket}`,
      method: 'GET'
    })
  }
};
