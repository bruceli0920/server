import request from "@/utils/request";

export default {
  // 查询当月中所有排期的日程
  findAllSchedule(date, params) {
    return request({
      url: `/schedule/findAllSchedule?month=${date}&platform=${params}`,
      method: "GET",
    });
  },
  // 查询当日所有排期
  findAllScheduleInfo(date,params) {
    return request({
      url: `/schedule/findAllScheduleInfo?day=${date}&platform=${params}`,
      method: "GET",
    });
  },
  //新增排期
  addSchedule(data) {
    return request({
      url: "/schedule/addSchedule",
      method: "POST",
      data,
    });
  },
};
