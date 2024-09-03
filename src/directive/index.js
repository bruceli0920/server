const modulesFiles = require.context('../directive', true, /\.js$/)
const directives = modulesFiles.keys().reduce((directives, modulePath) => {
  if (modulePath === './index.js') return directives
  const value = modulesFiles(modulePath)
  const directiveName = value.default.name // 指令名称
  directives[directiveName] = value.default.value
  return directives
}, {})

export default {
  install: (Vue) => {
    Object.keys(directives).forEach(key => {
      Vue.directive(key, directives[key])
    })
  }
}
