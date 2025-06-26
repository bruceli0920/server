
export const tableFileds = [
  {
    prop: 'trainingCode',
    label: '活动编号',
    type: '',
    columnConfig: {
      width: '170'
    }
  },
  {
    prop: 'trainingName',
    label: '实训活动名称',
    type: 'input',
    align: 'left',
    columnConfig: {
      minWidth: '300',
      headerAlign: 'center'
    }
  },
  {
    prop: 'trainingUnitName',
    label: '组织单位',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'createName',
    label: '组织人',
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
  {
    prop: 'statusName',
    label: '活动状态',
    type: 'input',
    columnConfig: { with: '120' }
  },
  {
    prop: 'finalStatus',
    label: '完成状态',
    type: 'input',
    slotName: 'finalStatusSlot',
    columnConfig: {}
  }
  // {
  //   prop: '',
  //   label: '操作',
  //   slotName: 'buttonSlot',
  //   columnConfig: { width: '120', fixed: 'right' }
  // }
]

export const tableFileds2 = [
  {
    prop: 'name',
    label: '实训课题名称',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'topicTypeName',
    label: '课题类型',
    type: 'input',
    columnConfig: {}
  },

  {
    prop: 'trainingName',
    label: '所属实训活动',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'createName',
    label: '组织人',
    type: 'input',
    columnConfig: {}
  },

  {
    prop: 'unitName',
    label: '组织单位',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'startTime',
    label: '开始时间',
    type: 'input',
    columnConfig: {},
    slotName: 'startTime'
  },

  {
    prop: 'endTime',
    label: '结束时间',
    type: 'input',
    columnConfig: {},
    slotName: 'endTime'
  },

  {
    prop: 'statusName',
    label: '状态',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: '',
    label: '操作',
    slotName: 'buttonSlot',
    columnConfig: { width: '120', fixed: 'right' }
  }
]

