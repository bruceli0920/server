const Mock = require('mockjs')

const data = Mock.mock({
  'item|100': [{
    loginCode: "admin",
    nickName: "欧阳夏天",
    mobile: "1391393939",
    email: "yhcz@163.com",
    "type|0-1": 0,
    "status|0-1": 0,
    createTime: "@date()",
    userRoleDTOList: [{ role: "管理员" }, { role: "超级管理员" }],
  }]
})

const list = Mock.mock({
  'item|100': [{
    departmentName: "监狱长办公室",
    deptFullName: "监狱长办公室",
    deptCode: "ORG01-000001",
    principal: "上官云飞",
    tsCreate: "@date()",
    "deptStatus|0-1": 0,
  }]
})

//logList 是日志管理页面的mock数据
const logList = Mock.mock({
  "item|100": [{
      loginCode: "admin",
      "type|0-1": 0, //日志类型
      operatorStatus: "创建维修单", //操作详情
      userRole: "管理员"//角色
  }]
})

const roleList = Mock.mock({
  'item|100': [{
    roleName: "管理员", //角色名称
    "roleType|0-1": 0, //系统角色
    "notesType|0-1":0, //有无备注
    loginCode: "admin",//创建人
    createTime: "@date()", //创建时间
    "status|0-1": 0, //状态
    userRoleDTOList: "管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员管理员" ,
  }]
})

module.exports = [
  {
    url: '/user/queryUserList',
    type: 'get',
    response: config => {
      return {
        resultInfo: {
          message: "查询用户列表成功",
          resultCode: 200
        },
        result: {
          data: {
            total: data.item.length,
            items: data.item
          }
        }
      }
    }
  },
  {
    url: '/department/list',
    type: 'get',
    response: config => {
      return {
        resultInfo: {
          message: "查询部门列表成功",
          resultCode: 200
        },
        result: {
          data: {
            total: list.item.length,
            items: list.item
          }
        }
      }
    }
  },
  {
    url: "/asset/user/qryLogList",
    type: "get",
    response: config => {
      return {
        code: 20000,
        list: {
          total: logList.item.length,
          items: logList.item
        }
      };
    }
  },
  {
    url: "/asset/user/qryRoleList",
    type: "get",
    response: config => {
      return {
        code: 20000,
        data: {
          total: roleList.item.length,
          items: roleList.item
        }
      }
    }
  }

]
