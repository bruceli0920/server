
// //活动Id
// private Integer id;
// //任务标题
// private String trainingName;
// //单位名称
// private String unitName;
// //开始时间
// @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
// private Date startTime;
// //结束时间
// @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
// private Date endTime;
// //创建人
// private String createName;
// //组织单位
// private String approveUnitName;
// //课题数量
// private Integer topicNum;
// //实训人员数量
// private Integer traineesNum;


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




