import request from "@/utils/request";
export function getLookBackList(params) {
  return request({
    url: `trainingReview/queryTrainingReviewList`,
    method: "get",
    params,
  });
}
// ?userId=126&roleId=16&pageNum=1&pageSize=10

// ?userId=126&topicId=73&trainingId=54
export function queryTrainingReviewDetail(params) {
  return request({
    url: `trainingReview/queryTrainingReviewDetail`,
    method: "get",
    params,
  });
}





//结束考试


export function updateTraineesStatus(data) {
  return request({
    url: `/trainingconsole/updatetraineesstatus`,
    method: "post",
    data,
  });
}








