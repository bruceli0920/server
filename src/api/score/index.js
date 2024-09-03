import request from "@/utils/request";

export default {
    // 查询评分台列表
    queryScoringtables(params) {
        return request({
            url: `/scoringtable/queryScoringtables`,
            method: "GET",
            params
        });
    },
    //根据任务查基本信息-详情接口
    // url: `/scoringtable/scoringTableDetail`,

    scoringTableDetail(params) {
        return request({
            url: `scoringtable/scoringTableDetail`,
            method: "GET",
            params
        });
    },

    publicScoringDetail(params) {
        return request({
            url: `scoringtable/publicScoringDetail`,
            method: "GET",
            params
        });
    },


    //评分详情
    traineesscore(params) {
        return request({
            url: `/scoringtable/traineesscore`,
            method: "GET",
            params
        });
    },
    //提交
    scoringsubmit(data) {
        return request({
            url: `/scoringtable/scoringsubmit`,
            method: "POST",
            data
        });
    },
    //保存
    scoringsave(data) {
        return request({
            url: `/scoringtable/scoringSave`,
            method: "POST",
            data
        });
    },
    // 导出参考答案
    exportAnswers(params) {
        return request({
            url: `/questions/exportAnswers`,
            method: "get",
            params,
            responseType: 'blob'
        });
    },
    // 导出学生答案
    exportStudentAnswers(data) {
        return request({
            url: `/questions/exportStudentAnswers`,
            method: "post",
            data,
            responseType: 'blob',
            timeout: 300000,
        });
    },
    // 导出评分 
    exportTrainingScoreByJudges(data ) {
        return request({
            url: `/scoringtable/exportTrainingScoreByJudgeList`,
            method: "post",
            data,
            responseType: 'blob',
            timeout: 300000,
        });
    },
};
