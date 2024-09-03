<template>
  <div :class="{'has-logo':showLogo}">
    <!-- <logo v-if="showLogo" :collapse="isCollapse" /> -->
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-openeds="activeIndex"
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="themes.menuBg"
        :text-color="themes.menuText"
        :unique-opened="false"
        :active-text-color="themes.menuActiveText"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item
          v-for="route in routes"
          :key="route.path"
          :item="route"
          :base-path="route.path"
        />
      </el-menu>
    </el-scrollbar>
    <hamburger
      :is-active="sidebar.opened"
      class="hamburger-container"
      @toggleClick="toggleSideBar"
    />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import logo from './logo'
import sidebarItem from './sidebarItem'
import themes from '@/styles/themes.scss'
import hamburger from '@/components/hamburger/hamburger'

export default {
  components: { sidebarItem, logo, hamburger },
  data(){
    return{
      isShow:false,
    }
  },
  computed: {
    ...mapGetters(['sidebar', 'menuList', 'currentMenuList']),
    routes() {
      // return this.$router.options.routes // 本地调试
      return this.currentMenuList // 线上环境
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      // if set path, the sidebar will highlight the path you set
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    themes() {
      return themes
    },
    isCollapse() {
      return !this.sidebar.opened
    },
    activeIndex(){
      return this.menuList.map(item=>item.path)
    }
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    }
  }
}
</script>
