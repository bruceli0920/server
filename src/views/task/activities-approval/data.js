export const statusObj = {
  1: '活动待审批',
  2: '活动审批完成',
  3: '活动审批完成'
}

export const tableFileds = [
  {
    prop: 'trainingName',
    label: '活动名称',
    type: 'input',
    align: 'left',
    columnConfig: {
      minWidth: '300',
      headerAlign: 'center'
    }
  },
  {
    prop: 'status',
    label: '审批状态',
    type: 'input',
    slotName: 'statusSlot',
    columnConfig: {}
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
    columnConfig: {
      width: '170'
    }
  },

  {
    prop: 'createTime',
    label: '创建时间',
    type: 'input',
    columnConfig: {},
    slotName: 'createTime'
  },

  {
    prop: 'auditor',
    label: '审批人',
    type: 'input',
    columnConfig: {}
  },
  {
    prop: 'updateTime',
    label: '更新时间',
    type: 'input',
    slotName: 'updateTime'
  },

  {
    prop: 'taskName',
    label: '报名时间',
    type: 'input',
    slotName: 'auditTimeSlot',
    columnConfig: { minWidth: '290' }
  },
  {
    prop: '',
    label: '操作',
    slotName: 'buttonSlot',
    columnConfig: { minWidth: 160, fixed: 'right' }
  }
]
