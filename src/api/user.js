import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/userlogin/login',
    method: 'post',
    data
  })
}

export function loginOutUser(data) {
  return request({
    url: '/userlogin/logoutuser',
    method: 'post',
    data
  })
}

export function register(data) {
  return request({
    url: '/user/register',
    method: 'post',
    data: data
    // params:query
  })
}

// 短信重置密码
export function resetPassword(data) {
  return request({
    url: '/user/resetPassword',
    method: 'post',
    data: data
  })
}

// 管理员重置密码
export function resetPasswordUser(data) {
  return request({
    url: '/user/resetPassword/' + data.userId,
    method: 'post',
    data: data
  })
}

export function getUserVaildateCode(data) {
  // {mobile:'111',type:'1'}
  var url = '/user/getUserVaildateCode/' + data.mobile + '/' + data.type
  return request({
    url: url,
    method: 'get'
    // params: data,
  })
}

export function version() {
  return request({
    url: '/admin/version',
    method: 'get'
  })
}
export function pic_info() {
  return request({
    url: '/admin/version',
    method: 'get'
  })
}

export function getInfo() {
  return request({
    url: '/user/getInfo',
    method: 'get'
  })
}

export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

export function resetPwd(data) {
  return request({
    url: '/user/resetPassword',
    method: 'post',
    data
  })
}

export function init() {
  return request({
    url: '/captcha/init',
    method: 'get'
  })
}

export function updatePwd(data) {
  return request({
    url: '/users/updatePwd',
    method: 'post',
    data
  })
}

export function resetpassword(data) {
  return request({
    url: '/user/reset/password',
    method: 'post',
    data
  })
}

//切换角色
export function chooseRole(params) {
  return request({
    url: '/userlogin/chooseRole',
    method: 'get',
    params
  })
}
