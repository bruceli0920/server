import axios from 'axios'
import { MessageBox, Message } from 'element-ui'
import store from '@/store'
import { removeToken, getToken } from '@/utils/auth'
// console.log(process.env.VUE_APP_BASE_API, 'yyyyyyy')
// create an axios instance
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  withCredentials: true, // send cookies when cross-domain requests
  timeout: 30000 // request timeout
})
// request interceptor
// 添加请求拦截器
service.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) config.headers.token = token
    // console.log(config, '请求拦截....')
    return config
  },
  (error) => {
    // 对请求错误做些什么
    Message({
      message: error.message,
      type: 'error',
      duration: 3000
    })
    return Promise.reject(error)
  }
)

// 添加响应拦截器
service.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    // if (response.data.code !== 200 && !response.data.size) {
    //   if (!time) {
    //     time = setTimeout(() => {
    //       Message.error(response.data.msg || '出错了，服务器错误')
    //       time = null
    //     }, 500)
    //   }
    // }
    if (response.data.msg === 'logout') {
      // Message({
      //   message: '会话过期请重新登录!',
      //   type: 'error',
      //   duration: 1000,
      //   onClose: async() => {
      //     // window.location.href = '/'
      //     await store.dispatch('user/resetToken')
      //     localStorage.clear()
      //     removeToken()
      //     window.location.href = `${window.location.origin}/home`
      //   }
      // })
      MessageBox.confirm('会话过期请重新登录', '', {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
        type: 'warning'
      }).finally(async() => {
        await store.dispatch('user/resetToken')
        localStorage.clear()
        removeToken()
        window.location.href = `${window.location.origin}/home`
      })
    }
    // console.log(response, 'responseresponseresponseresponseresponseresponse')
    if (response.config?.responseType === 'blob') {
      return {
        data: response.data,
        fileName: decodeURIComponent(response.headers?.['content-disposition']?.split('filename=').reverse()[0]),
        msg: '成功',
        code: 200
      }
    }
    // console.log(response, '响应拦截......response')
    return response.data
  },
  (error) => {
    // console.log(error, '响应拦截......error')
    const { status, data } = error.response
    const { msg, code } = data
    if (status === 401) {
      // 登录过期处理
      MessageBox.confirm(msg, '', {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
        type: 'warning'
      }).finally(async() => {
        await store.dispatch('user/resetToken')
        localStorage.clear()
        removeToken()
        window.location.href = `${window.location.origin}/home`
      })
      return Promise.reject(error)
    }
    // 对响应错误做点什么
    // if (!time) {
    //   time = setTimeout(() => {
    //     Message({
    //       message: error.message,
    //       type: 'error',
    //       duration: 3000
    //     })
    //     // time = null
    //   }, 3000)
    // }
    return Promise.reject(error)
  }
)

export default service
