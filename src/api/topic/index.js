import request from "@/utils/request";

export default {
    //字典查询
    queryAllByCode(params) {
        return request({
            url: '/dict/allByCode?dictCode=' + params,
            method: 'get',
        })
    },
    //新增题目
    insertTopicType(data) {
        return request({
            url: "/topicType/insertTopicType",
            method: "POST",
            data,
        });
    },
    // 修改
    updateTopicType(data) {
        return request({
            url: "/topicType/updateTopicType",
            method: "POST",
            data,
        });
    },
    // 上下架
    putOrOffTOpContent(params) {
        return request({
            url: `/tOpeContent/putOrOffTOpContent?tOpeContentId=${params.id}&&listTypeId=${params.isListed}`,
            method: "GET",
        });
    },
    // 查询课题分类列表
    pageTopicType(params) {
        return request({
            url: `/topicType/pageTopicType`,
            method: "GET",
            params
        });
    },
    //删除
    deleteTopic(params) {
        return request({
            url: `/topicType/deleteTopicType?id=${params}`,
            method: "GET",
        });
    },
    // 新增实验类型 
    saveDetail(data) {
        return request({
            url: "dict/saveDetail",
            method: "POST",
            data,
        });
    },
    // 删除实验类型
    deleteDetail(params) {
        return request({
            url: `dict/deleteDetail?id=${params}`,
            method: "GET",
        });
    },
    //新增实训课题列表查询
    selectTrainingList(params) {
        return request({
            url: `/training/selectTrainingList`,
            method: "GET",
            params
        });
    },
    //根据任务查询课题
    allTopic(params) {
        return request({
            url: `/topic/allTopic?trainingId=${params}`,
            method: "GET",
        });
    },
    allTopicType() {
        return request({
            url: `/topicType/allTopicType`,
            method: "GET",
        });
    },
    //新增课题
    insertTopic(data) {
        return request({
            url: "/topic/insertTopic",
            method: "POST",
            data,
        });
    },
    //删除课题
    deleteTopic(params) {
        return request({
            url: "/topic/deleteTopic",
            method: "get",
            params,
        });
    },
    //场景列表
    scenelist(data) {
        return request({
            url: "/scene/scenelist",
            method: "post",
            data,
        });
    },
    //新增场景
    addscene(data) {
        return request({
            url: "/scene/addscene",
            method: "POST",
            data,
        });
    },
    // 修改场景
    updatescene(data) {
        return request({
            url: "/scene/updatescene",
            method: "POST",
            data,
        });
    },
    // 删除场景
    deletetopicscene(params) {
        return request({
            url: `/scene/${params.topicId}/${params.sceneId}/deletetopicscene`,
            method: "DELETE",
        });
    },
    // 删除场景--场景列表
    deletescene(params) {
        return request({
            url: `/scene/${params.sceneId}/deletescene`,
            method: "DELETE",
        });
    },
    //课题配置
    configtopic(data) {
        return request({
            url: "/scene/configtopic",
            method: "post",
            data,
        });
    },
    //课题配置-任务信息详情
    trainingconfigdetails(params) {
        return request({
            url: `/training/${params}/trainingconfigdetails`,
            method: "get",
        });
    },
    //人员审核-删除人员
    deleteTrainees(params) {
        return request({
            url: `/trainees/deleteTrainees?ids=${params}`,
            method: "GET",
        });
    },
    // 人员配置-审核完成
    approveTraineesList(params) {
        return request({
            url: `/trainees/approveTraineesList`,
            method: "get",
            params
        });
    },
    //查询系统列表
    findSupportsName(params) {
        return request({
            url: `supportsSystem/findSupportsName`,
            method: "GET",
            params
        });
    },
    findSupportsName(params) {
        return request({
            url: `supportsSystem/findSupportsName`,
            method: "GET",
            params
        });
    },
    // 实训试验--列表查询
    scenepagelist(data) {
        return request({
            url: `scene/scenepagelist`,
            method: "post",
            data
        });
    },
    // 实训试验--同步第三方实验场景
    syncthirdscenes(params) {
        return request({
            url: `scene/syncthirdscenes`,
            method: "get",
            params
        });
    },
    // 第三方实验场景-场景详情
    thirdscenedetails(params) {
        return request({
            url: `scene/${params.sceneId}/thirdscenedetails`,
            method: "get",
        })
    },
    // 第三方实验场景-场景详情-控制台
    querythirdscenedetail(params) {
        return request({
            url: `trainingconsole/${params.trainingTopicPracticeId}/querythirdscenedetail`,
            method: "get",
        })
    },
    // 检查
    executeCheck(params) {
        return request({
            url: `trainingconsole/${params.drillId}/executeCheck`,
            method: "get",
        })
    },
    // 回退
    executeRestore(params) {
        return request({
            url: `trainingconsole/${params.drillId}/executeRestore`,
            method: "get",
        })
    },
    // 终止演练
    stopDrill(params) {
        return request({
            url: `trainingconsole/${params.drillId}/stopDrill`,
            method: "get",
        })
    },
    // 填写结果
    saveResult(data) {
        return request({
            url: `trainingconsole/saveResult`,
            method: "post",
            data
        })
    },
    // 填写结果
    updateDrill (data) {
        return request({
            url: `trainingconsole/updateDrill `,
            method: "post",
            data
        })
    },
};
