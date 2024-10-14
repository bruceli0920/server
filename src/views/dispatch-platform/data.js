export const popInfos = {
  0: [{ code: 0, stepname: "开始", rolelist: [{ roleType: 1, label: "总调度:", text: "请检查人员是否到齐，并确认开始" }], type: "text" }],
  1: [{ code: 1, stepname: "前置检查", rolelist: [{ roleType: 3, label: "华为调度:", text: "检查故障注入环境是否具备", }, { label: "实训云调度:", text: "检查活动配置信息是否有变更", }], type: "text" }],
  2: [{ code: 2, stepname: "准备故障注入", rolelist: [{ roleType: 3, label: "华为调度:", text: "请注入故障" }], type: "text" }],
  3: [{ code: 3, stepname: "故障注入完成", rolelist: [{ roleType: 3, label: "华为调度:", text: "完成故障注入，并输入故障演练ID" }], type: "input" }],
  4: [{ code: 4, stepname: "开始考卷配置", rolelist: [{ roleType: 4, label: "实训云调度:", text: "？？" }], type: "input" }],
  5: [{ code: 5, stepname: "完成开始排至", rolelist: [{ roleType: 4, label: "实训云调度:", text: "请确认是否配置无误" }], type: "input" }],
  6: [{ code: 6, stepname: "考生入场", rolelist: [{ roleType: 1, label: "总调度:", text: "请通知考生入场" }], type: "input" }],
  7: [{ code: 7, stepname: "考生离场", rolelist: [{ roleType: 1, label: "总调度:", text: "请通知考生离场" }], type: "input" }],

  8: [{ code: 8, stepname: "故障恢复检查", rolelist: [{ roleType: 3, label: "华为调度:", text: "请执行故障恢复检查" }], type: "text" }],
  9: [{ code: 9, stepname: "完成故障恢复", rolelist: [{ roleType: 3, label: "华为调度:", text: "请确认完成故障恢复" }], type: "text" }],

  10: [{ code: 10, stepname: "结束", rolelist: [{ roleType: 1, label: "总调度:", text: "结束当前调度" }], type: "input" }],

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



// @TableId(value = "id", type = IdType.AUTO)
//     private Integer id;
//     //三方演练ID
//     private Long thirdDrillId;
//     //活动ID
//     private Integer trainingId;
//     //课题ID
//     private Integer topicId;
//     //课题ID
//     private Integer userId;
//     //调度状态：0-未开始；1-进行中；2-已完成;3-暂停
//     private Integer status;
//     //前置检查按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer preInspectionStatus;
//     //前置检查名称
//     private String preInspectionName;
//     //准备故障注入按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer prepareInjectionStatus;
//     //准备故障注入名称
//     private String prepareInjectionName;
//     //故障注入完成按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer injectionEndStatus;
//     //故障注入完成名称
//     private String injectionEndName;
//     //开始考卷配置按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer startExamConfigStatus;
//     //开始考卷配置名称
//     private String startExamConfigName;
//     //完成考卷配置按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer endExamConfigStatus;
//     //完成考卷配置名称
//     private String endExamConfigName;
//     //考生入场按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer examineeAdmissionStatus;
//     //考生入场名称
//     private String examineeAdmissionName;
//     //考生离场按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer examineeGooutStatus;
//     //考生离场名称
//     private String examineeGooutName;
//     //考试故障恢复检查按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer examRecoveryCheckStatus;
//     //考试故障恢复检查名称
//     private String examRecoveryCheckName;
//     //完成故障恢复按钮状态：0-未开始；1-进行中；2-已完成
//     private Integer completeInjectionStatus;
//     //完成故障恢复名称
//     private String completeInjectionName;
//     //平台类型：1-阿里侧；2-华为侧
//     private Integer platform;
// 	//开始时间
//     @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
//     private Date startTime;
//     //结束时间
//     @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
//     private Date endTime;
//     //预计结束时间
//     @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
//     private Date expectedEndTime;
//     //前置检查标识
//     private Integer preInspectionCode;
//     //准备故障注入标识
//     private Integer prepareInjectionCode;
//     //故障注入完成标识
//     private Integer injectionEndCode;
//     //开始考卷配置标识
//     private Integer startExamConfigCode;
//     //完成考卷配置标识
//     private Integer endExamConfigCode;
//     //考生入场标识
//     private Integer examineeAdmissionCode;
//     //考生离场标识
//     private Integer examineeGooutCode;
//     //考试故障恢复检查标识
//     private Integer examRecoveryCheckCode;
//     //完成故障恢复标识
//     private Integer completeInjectionCode;

export const tableFileds = [
  {
    prop: "trainingName",
    label: "实训活动名称",
    type: "",
    columnConfig: {},
  },
  {
    prop: "createName",
    label: "组织人",
    type: "input",
    columnConfig: {},
  },
  {
    prop: "unitName",
    label: "组织单位",
    type: "input",
    columnConfig: {},
  },
  {
    prop: "startTime",
    label: "开始时间",
    type: "input",
    slotName: "startTime",
    columnConfig: {},
  },

  {
    prop: "endTime",
    label: "结束时间",
    type: "input",
    slotName: "endTime",
    columnConfig: {},
  },
  // {
  //   prop: "topicTypeName",
  //   label: "课题类型",
  //   type: "input",
  //   columnConfig: {},
  // },
  {
    prop: "topicNum",
    label: "课题数",
    type: "input",
    columnConfig: {},
  },
  {
    prop: "traineesNum",
    label: "实训人数",
    type: "input",
    columnConfig: {},
  },
  // {
  //   prop: "trainingName",
  //   label: "所属实训活动",
  //   type: "input",
  //   columnConfig: {},
  // },



  // {
  //   prop: "statusName",
  //   label: "课题状态",
  //   type: "input",
  //   // slotName: "statuSlot",
  //   columnConfig: {},
  // },
  {
    prop: "",
    label: "操作",
    slotName: "buttonSlot",
    columnConfig: { width: '160', fixed: 'right' },
  },
];




