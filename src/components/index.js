import ExForm from '@/components/ex-form'
import ExTable from '@/components/ex-table'
import AppMain from '@/layout/components/appMain.vue' // 全局引用解决循环引用报错问题
import Navbar from '@/layout/components/navbar.vue' // 全局引用解决循环引用报错问题

const globalComponents = {
  ExForm,
  ExTable,
  AppMain,
  Navbar
}

export default {
  install: (Vue) => {
    Object.keys(globalComponents).forEach(key => {
      Vue.component(key, globalComponents[key])
    })
  }
}
