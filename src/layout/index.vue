<template>
  <div :class="classObj" class="app-wrapper">
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <navbar />
    <div class="main-container">
      <!-- <div :class="{ 'fixed-header': fixedHeader }"> -->
      <sidebar v-if="showSidebar" class="sidebar-container" />
      <div class="bottom">
        <!-- <tags-view /> -->
        <div class="bottom-header">
          <hamburger
            v-if="showSidebar"
            :is-active="sidebar.opened"
            class="hamburger-container"
            @toggleClick="toggleSideBar"
          />
          <Breadcrumb v-if="showSidebar" />
        </div>

        <!-- </div> -->
        <app-main class="appMain" />
      </div>
      <!-- 头部导航 -->
    </div>
  </div>
</template>

<script>
import hamburger from '@/components/hamburger/hamburger'
import Breadcrumb from '@/components/breadcrumb/breadcrumb.vue'
import { navbar, sidebar, appMain } from './components'
import tagsView from './components/tagsView'
import resizeMixin from './mixin/resizeHandler'
export default {
  name: 'Layout',
  components: {
    navbar,
    sidebar,
    tagsView,
    appMain,
    Breadcrumb,
    hamburger
  },
  mixins: [resizeMixin],
  props: {
    showSidebar: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    sidebar() {
      return this.$store.state.app.sidebar
    },
    device() {
      return this.$store.state.app.device
    },
    fixedHeader() {
      return this.$store.state.settings.fixedHeader
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile'
      }
    }
  },
  methods: {
    handleClickOutside() {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    },
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~@/styles/mixin.scss';
@import '~@/styles/variables.scss';

.app-wrapper {
  @include clearfix;
  // position: relative;
  height: 100%;
  width: 100%;
  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
  .main-container {
    display: flex;
    // background: $mainContainerBackground;
    background: #ffffff;
    .bottom {
      flex: 1;
      width: calc(100% - 210px);
      .bottom-header {
        display: flex;
        align-items: center;
        background-color: #e5e9ec;
        .hamburger-container {
          margin-left: 10px;
          // width: 32px;
          // height: 22px;
          // padding-top: 5px;
          cursor: pointer;
          // transition: background 0.3s;
          // -webkit-tap-highlight-color: transparent;
          &:hover {
            background: rgba(0, 0, 0, 0.025);
          }
        }
      }
    }
    .appMain {
      height: calc(100% - 50px);
    }
    .sidebar-container {
      width: 210px;
      border-right: 1px solid #09B28E;
    }
  }
}
.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.mobile .fixed-header {
  width: 100%;
}
::v-deep .app-breadcrumb.el-breadcrumb {
  margin-left: 0;
}
</style>
