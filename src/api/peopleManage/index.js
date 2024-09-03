import request from "@/utils/request";

export default {
    // 查询所在单位
    selectUsersUnit(params) {
        return request({
            url: `/users/selectUsersUnit`,
            method: "GET",
            params
        });
    },
    //查询人员列表
    selectUsersByRole(params) {
        return request({
            url: "/users/selectUsersByRole",
            method: "GET",
            params,
        });
    },
    //查询角色列表
    selectUsersRole(params) {
        return request({
            url: "/users/selectUsersRole",
            method: "GET",
            params,
        });
    },
    // 禁用或者启用接口
    updateUsersStatus(params) {
        return request({
            url: "/users/updateUsersStatus",
            method: "GET",
            params,
        });
    },
    //新增
    addUser(data) {
        return request({
            url: "/users/addUser",
            method: "POST",
            data,
        });
    },
    // 修改
    updateUser(data) {
        return request({
            url: "/users/updateUser",
            method: "POST",
            data,
        });
    },
    // 重置为初始密码
    resetPwd(params) {
        return request({
            url: "/users/resetPwd",
            method: "GET",
            params,
        });
    },
};
