
export const tableFileds = [
  {
    prop: 'name',
    label: '实训课题名称',
    type: '',
    align: 'left',
    columnConfig: {
      minWidth: '180',
      headerAlign: 'center'
    }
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
    align: 'left',
    columnConfig: {
      minWidth: '300',
      headerAlign: 'center'
    }
  },
  {
    prop: 'trainingStartTime',
    label: '开始时间',
    slotName: 'trainingStartTime',
    type: 'input',
    columnConfig: {}
  },

  {
    prop: 'trainingEndTime',
    label: '结束时间',
    type: 'input',
    slotName: 'trainingEndTime',
    columnConfig: {}
  },
  {
    prop: 'statusName',
    label: '实训状态',
    type: 'input',
    // slotName: "statuSlot",
    columnConfig: {}
  },
  {
    prop: '',
    label: '操作',
    slotName: 'buttonSlot',
    columnConfig: { width: '200', fixed: 'right' }
  }
]

