import request from "@/utils/request";

export default {
  // 查询平台信息信息
  findAllplantform(params) {
    return request({
      url: `/plantform/findAllplantform`,
      method: "GET",
    });
  },
  //新增
  addPlantform(data) {
    return request({
      url: "/plantform/addPlantform",
      method: "POST",
      data,
    });
  },
  // 修改
  updatePlantform(data) {
    return request({
      url: "/plantform/updatePlantform",
      method: "POST",
      data,
    });
  },
};
