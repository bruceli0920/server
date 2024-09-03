const tokens = {
  "11": "11:" + "mockTokenString",
  "22": "22:" + "mockTokenString",
  "13376082008":"13376082008:" + "mockTokenString"
}

const users = {
  '11': {
    result: {
      permissionDtoList: {
        0: {
          parentId: 1 
        }
      },
      status: 1,
      "userRoles": [
        {
          "role": "Admin",
          "roleId": 0,
          "userRoleId": 0
        }
      ],
    },
    resultInfo: {
      resultCode: 200, 
      message: "mock getInfo操作成功"
    }
  }
}

module.exports = [
  // verification code
  {
    url: '/captcha/init',
    type: 'get',
    response: _ => {
      return {
        resultInfo: {
          message: "success",
          resultCode: 200
        },
        result: 'thisisastringofKEY'
      }
    }
  },

  // user login
  {
    url: '/login',
    type: 'post',
    response: config => {
      const username = "11"
      const token = tokens[username]

      // mock error
      if (!token) {
        return {
          code: 60204,
          message: 'account and password are incorrect.'
        }
      }
      return {
        resultInfo: {
          message: "登录成功",
          resultCode: 200
        },
        result: token
      }
    }
  },

  // get user info
  {
    url: '/user/getInfo',
    type: 'get',
    response: config => {
      const username = "11"
      const info = users[username]

      if (info) {
        return info
      } else {
        return {
          code: 60001,
          message: 'mock getInfo ERROR!!!.'
        }
      }
    }
  },

  // user logout
  {
    url: '/logout',
    type: 'post',
    response: _ => {
      return {
        code: 20000,
        data: 'success'
      }
    }
  }
]
