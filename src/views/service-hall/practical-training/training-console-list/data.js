
export const tableFileds = [
  {
    prop: 'trainingName',
    label: '实训活动名称',
    type: '',
    align: 'left',
    columnConfig: {
      minWidth: '300',
      headerAlign: 'center'
    }
  },
  {
    prop: 'createName',
    label: '组织人',
    type: 'input',
    columnConfig: {
      width: '170'
    }
  },
  {
    prop: 'trainingUnitName',
    label: '组织单位',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'startTime',
    label: '开始时间',
    type: 'input',
    slotName: 'startTime',
    columnConfig: {}
  },

  {
    prop: 'endTime',
    label: '结束时间',
    type: 'input',
    slotName: 'endTime',
    columnConfig: {}
  },
  // {
  //   prop: "topicTypeName",
  //   label: "课题类型",
  //   type: "input",
  //   columnConfig: {},
  // },
  {
    prop: 'topicNums',
    label: '课题数',
    type: 'input',
    columnConfig: {
      width: '110'
    }
  },
  {
    prop: 'traineesNums',
    label: '实训人数',
    type: 'input',
    columnConfig: {
      width: '110'
    }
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
    prop: '',
    label: '操作',
    slotName: 'buttonSlot',
    columnConfig: { minWidth: '160', fixed: 'right' }
  }
]

