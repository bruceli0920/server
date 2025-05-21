import { logout } from '@/api/user'
import { getToken, removeToken } from '@/utils/auth'
import { resetRouter } from '@/router'

const getDefaultState = () => {
  return {
    token: getToken(),
    avatar: '',
    roles: localStorage.getItem('user_roles') === 'undefined' ? [] : JSON.parse(localStorage.getItem('user_roles')),
    menus: null,
    status: 0,
    userId: localStorage.getItem('user_id'),
    userName: localStorage.getItem('user_name'),
    nowRoleId: localStorage.getItem('user_nowRoleId'),
    nickName: '',
    userOrgName: localStorage.getItem('user_OrgName'),
    userOrgId: localStorage.getItem('user_OrgId'),
    phone: localStorage.getItem('user_phone'),
    account: localStorage.getItem('user_account'),
    roleGrade: localStorage.getItem('roleGrade')
  }
}

const state = getDefaultState()

const mutations = {
  RESET_STATE: (state) => {
    Object.assign(state, getDefaultState())
  },
  SET_TOKEN: (state, token) => {
    state.token = token
  },
  SET_AVATAR: (state, avatar) => {
    state.avatar = avatar
  },
  SET_INTRODUCTION: (state, introduction) => {
    state.introduction = introduction
  },
  SET_ROLES: (state, roles) => {
    localStorage.setItem('user_roles', JSON.stringify(roles || []))
    state.roles = roles || []
  },
  SET_MENUS: (state, menus) => {
    state.menus = menus
  },
  SET_STATUS: (state, status) => {
    state.status = status
  },
  SET_USER_ID: (state, userId) => {
    localStorage.setItem('user_id', userId)
    state.userId = userId
  },
  SET_USER_PHONE: (state, phone) => {
    localStorage.setItem('user_phone', phone)
    state.phone = phone
  },
  SET_USER_ACCOUNT: (state, account) => {
    localStorage.setItem('user_account', account)
    state.account = account
  },
  SET_USERNAME: (state, userName) => {
    localStorage.setItem('user_name', userName)
    state.userName = userName
  },
  SET_NICKNAME: (state, nickName) => {
    state.nickName = nickName
  },
  SET_USER_ORGNAME: (state, userOrgName) => {
    localStorage.setItem('user_OrgName', userOrgName)
    state.userOrgName = userOrgName
  },
  SET_USER_ORGID: (state, userOrgId) => {
    localStorage.setItem('user_OrgId', userOrgId)
    state.userOrgId = userOrgId
  },
  SET_USER_NOWROLEID: (state, nowRoleId) => {
    localStorage.setItem('user_nowRoleId', nowRoleId)
    state.nowRoleId = nowRoleId
  },

  SET_ROLE_GRADE: (state, roleGrade) => {
    localStorage.setItem('roleGrade', roleGrade)
    state.roleGrade = roleGrade
  }
}

const actions = {
  // user login
  // userLogin({ commit }, userInfo) {
  //   return new Promise((resolve, reject) => {
  //     login(userInfo).then(response => {
  //       commit('SET_TOKEN', response.result)
  //       setToken(response.result)
  //       resolve()
  //     }).catch(error => {
  //       reject(error)
  //     })
  //   })
  // },
  saveTokenToStore({ commit }, token) {
    commit('SET_TOKEN', token)
  },

  saveUserInfo({ commit }, result) {
    const {
      avatar,
      departmentIds,
      email,
      loginCode,
      mobile,
      nickName,
      openId,
      permissionDtoList: menus,
      phone,
      account,
      sex,
      sign,
      status,
      userDeptPositionDtoList,
      userId,
      userName,
      userLoginName,
      roles,
      userOrgName,
      userOrgId,
      nowRoleId,
      userType,
      roleGrade
    } = result

    commit('SET_AVATAR', avatar)
    // commit('SET_ROLES', roles.map(item => item.role))
    commit('SET_MENUS', menus)
    commit('SET_STATUS', status)
    commit('SET_USER_ID', userId)
    commit('SET_USERNAME', userName)
    commit('SET_USER_PHONE', phone)
    commit('SET_USER_ACCOUNT', account)
    commit('SET_NICKNAME', nickName)
    commit('SET_ROLES', roles || [])
    commit('SET_USER_ORGNAME', userOrgName)
    commit('SET_USER_ORGID', userOrgId)
    commit('SET_USER_NOWROLEID', nowRoleId)
    commit('SET_ROLE_GRADE', roleGrade)

    // it's designed for verifying the assessible menus match frontend route table
    // for (const item in menus) {
    //   console.log(item, menus[item].menuName, menus[item].menuTarget)
    // }
  },

  // user logout
  logout({ commit, state }) {
    return new Promise((resolve, reject) => {
      logout(state.token).then(() => {
        this.resetToken()
        resetRouter()
      }).catch(error => {
        reject(error)
      })
    })
  },

  // reset token
  resetToken({ commit }) {
    return new Promise(resolve => {
      removeToken() // must remove  token  first
      commit('RESET_STATE')
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
