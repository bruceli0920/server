import request from "@/utils/request";

export default {
    //字典查询
    queryAllByCode(params) {
        return request({
            url: '/dict/allByCode?dictCode=' + params,
            method: 'get',
        })
    },
    //查询实验列表
    pageTOpContent(params) {
        return request({
            url: `/tOpeContent/pageTOpContent?pageNum=${params.pageNum}&&userId=${params.userId}`,
            method: "GET",
        });
    },
    // 个人实操-保存接口
    savePersonContent(data) {
        return request({
            url: "/tOpeContent/savePersonContent",
            method: "POST",
            data,
        });
    },
}