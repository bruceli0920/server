export const statusObj={
  1:"活动待审批",
  2:"活动审批完成",
  3:"活动审批完成",
}

export const tableFileds = [
  // {
  //   prop: "id",
  //   label: "ID",
  //   type: "",
  //   columnConfig: {},
  // },
  {
    prop: "trainingName",
    label: "活动名称",
    type: "input",
    columnConfig: {},
  },
  {
    prop: "status",
    label: "审批状态",
    type: "input",
    slotName: "statusSlot",
    columnConfig: {},
  },
  {
    prop: "trainingUnitName",
    label: "组织单位",
    type: "input",
    columnConfig: {},
  },
  {
    prop: "createName",
    label: "组织人",
    type: "input",
    columnConfig: {},
  },

  {
    prop: "createTime",
    label: "创建时间",
    type: "input",
    columnConfig: {},
    slotName: "createTime",
  },

  {
    prop: "auditor",
    label: "审批人",
    type: "input",
    columnConfig: {},
  },

  // {
  //   prop: "auditorTime",
  //   label: "审批时间",
  //   type: "input",}
    
    
    {
      prop: "updateTime",
      label: "更新时间",
      type: "input",
      slotName: "updateTime",
    },

  

  {
    prop: "taskName",
    label: "报名时间",
    type: "input",
    slotName: "auditTimeSlot",
    columnConfig: { minWidth: "300",},
  },

  

  // {
  //   prop: "roleStatus",
  //   label: "角色状态",
  //   type: "input",
  //   columnConfig: {},
  // },
  // { prop: "", label: "角色成员", slotName: "roleSlot", columnConfig: {} },

  {
    prop: "",
    label: "操作",
    slotName: "buttonSlot",
    columnConfig: { width: 120, fixed: 'right' },
  },
];
