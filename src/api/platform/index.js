import request from "@/utils/request";

export default {
    // 查询系统信息
    findAllSupports(params) {
        return request({
            url: `/supportsSystem/findAllSupports`,
            method: "GET",
            params
        });
    },
    //新增
    addSupports(data) {
        return request({
            url: "/supportsSystem/addSupports",
            method: "POST",
            data,
        });
    },
    //修改
    updateSupports(data) {
        return request({
            url: "/supportsSystem/updateSupports",
            method: "POST",
            data,
        });
    },
    // 删除
    deleteSupportsById(params) {
        return request({
            url: `/supportsSystem/deleteSupportsById`,
            method: "GET",
            params
        });
    },
};
