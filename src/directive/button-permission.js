import store from '@/store'
function checkArray(key) {
  const arr = store.getters && store.getters.permissionButtons ? store.getters.permissionButtons.map(v => v.id) : []
  const index = arr.indexOf(key)
  if (index > -1) {
    return true // 有权限
  } else {
    return false // 无权限
  }
}

const permission = {
  inserted: function(el, binding) {
    const permission = binding.value // 获取到 v-permission的值
    if (permission) {
      const hasPermission = checkArray(permission)
      if (!hasPermission) {
        // 没有权限 移除Dom元素
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      // 没有权限 移除Dom元素
      el.parentNode && el.parentNode.removeChild(el)
    }
  }
}

export default {
  name: 'permission', // 指令名称
  value: permission
}
