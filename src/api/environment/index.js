
import request from "@/utils/request";

export default {
    //查询列表
    pageTOpeEnviManage(params) {
        return request({
            url: `/tOpeEnviManage/pageTOpeEnviManage?pageNum=${params}`,
            method: "get",
        });
    },
    // 修改数据
    updateTOpeEnviManage(data) {
        return request({
            url: "/tOpeEnviManage/updateTOpeEnviManage",
            method: "POST",
            data,
        });
    },
};
