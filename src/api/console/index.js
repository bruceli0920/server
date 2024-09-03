import request from "@/utils/request";

export default {
    //新增比武配置数据
    saveTOpeActivityp(data) {
        return request({
            url: "/tOpeActivity/saveTOpeActivity",
            method: "POST",
            data,
        });
    },
    //字典查询
    queryAllByCode(params) {
        return request({
            url: '/dict/allByCode?dictCode=' + params,
            method: 'get',
        })
    },
    // 查询科目
    findAllListTOpeContent(params) {
        return request({
            url: '/tOpeContent/findAllListTOpeContent',
            method: 'get',
            params
        })
    },
    //查询实验控制台列表
    pageTOpeActivity(params) {
        return request({
            url: `/tOpeActivity/pageTOpeActivity?pageNum=${params}`,
            method: "get",
        });
    },
    // 删除试题
    deleteTOpeActivity(data) {
        return request({
            url: `/tOpeActivity/deleteTOpeActivity?tOpeActivityId=${data}`,
            method: "GET",
        });
    },
    updateTopicTrainees(params) {
        return request({
            url: "/trainees/chooseTopicTrainees",
            method: "get",
            params,
        });
    },
    // 开始实训
    topicsStart(data) {
        return request({
            url: "/trainingconsole/topicsstart",
            method: "post",
            data,
        });
    },

    // 生成试卷
    generateExam(data) {
        return request({
            url: "/trainingconsole/generateexam",
            method: "post",
            data,
        });
    },
    previewExam(trainingId) {
        return request({
            url: `trainingconsole/${trainingId}/previewexam`,
            method: "get",

        });
    },

    //控制台列表--结束

    restrictTraining(id) {
        return request({
            url: `training/restrictTraining?id=${id}`,
            method: "get",

        });
    },

    //控制台回退功能  http://localhost:8090/cloud/topic/resetconfig


    resetconfig(data) {
        return request({
            url: `topic/resetconfig`,
            method: "post",
            data,
        });
    },

    changeScorePublicStatus(params) {
        return request({
            url: `scoringtable/changeScorePublicStatus`,
            method: "get",//// isPublic (1是发布评分  0是撤回发布)  传参topicId和isPublic
            params,
        });
    },


    exportSocre(params) {
        return request({
            url: `scoringtable/exportSocre`,
            method: "get",
            params,
            responseType: 'blob'
        });
    },
    // 修改结束时间
    updateEndTime(data) {
        return request({
            url: "/trainingconsole/extendTime",
            method: "post",
            data,
        });
    },

}



