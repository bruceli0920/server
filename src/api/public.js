// const { httpTreeList, httpLookPicture } = require("./basicsDeploy/staff")
import { Message } from 'element-ui'
import { getToken } from '@/utils/auth' // get token from cookie
// 下载的方法
export function puclicDownload(url, name) {
  const domA = document.createElement('a') // 创建a标签
  domA.style.display = 'none'
  domA.href = url
  domA.setAttribute('target', '_blank')
  domA.setAttribute('download', name)
  domA.click() // 自执行点击事件
  URL.revokeObjectURL(domA.href) // 释放URL对象
}

// 下载url
export function downloadFile(url) {
  fetch(url)
    .then(response => response.blob())
    .then(blob => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = true

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    })
}
// 组织树

// export async function getOrgTreeList() {
//   const { result } = await httpTreeList()
//   return result
// }

// // 图片展示
// export async function lookPicture(url) {
//   let imgUrl = await httpLookPicture(url)
//   imgUrl = window.URL.createObjectURL(imgUrl)
//   return imgUrl
// }

// 文件流下载
export function puclicDownloadExcel(data, title) {
  const url = window.URL.createObjectURL(new Blob([data]))
  const a = document.createElement('a')
  a.href = url
  a.setAttribute('download', title)
  a.click()
  window.URL.revokeObjectURL(url)
  Message.success('操作成功')
}

// 文件校验
// file 文件、arr 文件类型列表、str 错误提示、size 文件大小校验
export function fileCheck(file, arr, str, size) {
  var index = file.name.lastIndexOf('.')
  // 获取后缀
  var ext = file.name.substr(index + 1).toLowerCase()
  // 输出结果
  var extarr = arr
  let flag = true

  if (extarr.indexOf(ext) == -1) {
    flag = false
    Message.error(str)
  }

  const isLt2M = file.size / 1024 / 1024 < size
  if (!isLt2M) {
    Message.error(`上传文件大小不能超过 ${size}MB!`)
    flag = false
  }
  return flag
}

export function open(title, content, callback, cancel = () => { }) {
  this.$confirm(content, title, {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    closeOnClickModal: false,
    type: 'warning'
  })
    .then(() => {
      callback()
    })
    .catch(() => {
      cancel()
    })
}

// 文件地址下载
export function puclicDownloadUrl(data) {
  window.open(`${window.location.protocol}//${window.location.host}${data.dir}${data.url}?${data.params}&token=${getToken()}`, '_blank')
}
