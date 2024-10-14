export const popInfos = {
  0: {
    code: 0, stepname: "开始", label: "总调度：", text: "请检查人员是否到齐，并确认开始",
    rolelist: { 1: { label: "总调度：", text: "请检查人员是否到齐，并确认开始" } }, type: "text"
  },
  1: {
    code: 1, stepname: "前置检查",
    rolelist: {
      2: { roleType: 2, label: "阿里调度：", text: "检查故障注入环境是否具备", },
      3: { roleType: 3, label: "华为调度：", text: "检查故障注入环境是否具备", },
      4: { roleType: 4, label: "实训云调度：", text: "检查活动配置信息是否有变更", },
    }, type: "text"
  },

  2: {
    code: 2, stepname: "准备故障注入",
    rolelist: {
      2: { roleType: 2, label: "阿里调度：", text: "请注入故障" },
      3: { roleType: 3, label: "华为调度：", text: "请注入故障" }
    }, type: "text"
  },


  3: {
    code: 3, stepname: "故障注入完成",
    rolelist: {
      2: { roleType: 2, label: "阿里调度：", text: "完成故障注入，并输入故障演练ID" },
      3: { roleType: 3, label: "华为调度：", text: "完成故障注入，并输入故障演练ID" }
    }, type: "input"
  },
  4: { code: 4, stepname: "开始考卷配置", rolelist: { 4: { roleType: 4, label: "实训云调度：", text: "当前ID是", text1: "请绑定ID，并设置开始时间" } }, type: "text" },
  5: { code: 5, stepname: "完成开始配置", rolelist: { 4: { roleType: 4, label: "实训云调度：", text: "请确认是否配置无误" } }, type: "text" },
  6: { code: 6, stepname: "考生入场", rolelist: { 1: { roleType: 1, label: "总调度：", text: "请通知考生入场" } }, type: "text" },
  7: { code: 7, stepname: "考生离场", rolelist: { 1: { roleType: 1, label: "总调度：", text: "请通知考生离场" } }, type: "text" },
  8: {
    code: 8, stepname: "故障恢复检查",
    rolelist: {
      2: { roleType: 2, label: "阿里调度：", text: "请执行故障恢复检查" },
      3: { roleType: 3, label: "华为调度：", text: "请执行故障恢复检查" }
    }, type: "text"
  },
  9: {
    code: 9, stepname: "完成故障恢复",
    rolelist: {
      2: { roleType: 2, label: "阿里调度：", text: "请确认完成故障恢复" },
      3: { roleType: 3, label: "华为调度：", text: "请确认完成故障恢复" }
    }, type: "text"
  },

  10: { code: 10, stepname: "结束", rolelist: { 1: { roleType: 1, label: "总调度：", text: "结束当前调度" } }, type: "text" },

}

export const popInfos2 = {
  // 1-阿里云  2-华为云
  1: {
    0: {
      code: 0, stepname: "开始", label: "总调度：", text: "请检查人员是否到齐，并确认开始",
      type: "text",
    },
    1: {
      code: 1, stepname: "前置检查",
      label: "阿里调度：", text: "检查故障注入环境是否具备",
      label2: "实训云调度：", text2: "检查活动配置信息是否有变更",
      type: "text",
    },

    2: {
      code: 2, stepname: "准备故障注入",
      label: "阿里调度：", text: "请注入故障",
      type: "text",
    },
    3: {
      code: 3, stepname: "故障注入完成",
      label: "阿里调度：", text: "完成故障注入，并输入故障演练ID",
      type: "input",

    },
    4: {
      code: 4, stepname: "开始考卷配置",
      label: "实训云调度：", text: "当前ID是", text1: "请绑定ID，并设置开始时间",
      type: "text",
    },
    5: {
      code: 5, stepname: "完成开始配置",
      label: "实训云调度：", text: "请确认是否配置无误",
      type: "text",
    },
    6: {
      code: 6, stepname: "考生入场", label: "总调度：", text: "请通知考生入场",
      type: "text",
    },
    7: {
      code: 7, stepname: "考生离场",
      label: "总调度：", text: "请通知考生离场",
      type: "text",
    },
    8: {
      code: 8, stepname: "故障恢复检查",
      label: "阿里调度：", text: "请执行故障恢复检查",
      type: "text",

    },
    9: {
      code: 9, stepname: "完成故障恢复",
      label: "阿里调度：", text: "请确认完成故障恢复",
      type: "text",
    },

    10: {
      code: 10, stepname: "结束",
      label: "总调度：", text: "结束当前调度",
      type: "text",
    },
  },
  // 2--华为调度：
  2: {
    0: {
      code: 0, stepname: "开始", label: "总调度：", text: "请检查人员是否到齐，并确认开始",
      type: "text",
    },
    1: {
      code: 1, stepname: "前置检查",
      label: "华为调度：", text: "检查故障注入环境是否具备",
      label2: "实训云调度：", text2: "检查活动配置信息是否有变更",
      type: "text",
    },
    2: {
      code: 2, stepname: "准备故障注入",
      label: "华为调度：", text: "请注入故障",
      type: "text",
    },
    3: {
      code: 3, stepname: "故障注入完成",
      label: "华为调度：", text: "完成故障注入，并输入故障演练ID",
      type: "input",
    },
    4: {
      code: 4, stepname: "开始考卷配置",
      label: "实训云调度：", text: "当前ID是", text1: "请绑定ID，并设置开始时间",
      type: "text",
    },
    5: {
      code: 5, stepname: "完成开始配置",
      label: "实训云调度：", text: "请确认是否配置无误",
      type: "text",
    },
    6: {
      code: 6, stepname: "考生入场", label: "总调度：", text: "请通知考生入场",
      type: "text",
    },
    7: {
      code: 7, stepname: "考生离场",
      label: "总调度：", text: "请通知考生离场",
      type: "text",
    },

    8: {
      code: 8, stepname: "故障恢复检查",
      label: "华为调度：", text: "请执行故障恢复检查",
      type: "text",

    },
    9: {
      code: 9, stepname: "完成故障恢复",
      label: "华为调度：", text: "请确认完成故障恢复",
      type: "text",
    },

    10: {
      code: 10, stepname: "结束",
      label: "总调度：", text: "结束当前调度",
      type: "text",
    },
  }
}


export const progressStatus = { 0: "未开始", 1: "进行中", 2: '已结束' }

// CHIEF_DISPATCHER(1, "调度总指挥"),
// ALI_DISPATCHER(2, "阿里调度"),
// HUAWEI_DISPATCHER(3, "华为调度"),
// TRAINING_DISPATCHER(4, "实训云调度"),
// ALI_EXAM_DISPATCHER(5, "阿里考场调度"),
// HUAWEI_EXAM_DISPATCHER(6, "华为考场调度");

export const StepTemplate = [{ code: 0, name: "" }, { code: 1, name: "" },
{ code: 2, name: "" }, { code: 3, name: "" }, { code: 4, name: "" },
{ code: 5, name: "" }, { code: 6, name: "" }, { code: 7, name: "" },
{ code: 8, name: "" }, { code: 9, name: "" }, { code: 10, name: "" }, { code: 11, name: "" }]











