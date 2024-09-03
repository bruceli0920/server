<template>
  <div>
    <svg-icon :icon-class="isFullscreen?'fullscreenexit':'fullscreenenter'" class="screenfull" @click="click" />
  </div>
</template>

<script>
// import screenfull from 'screenfull'

export default {
  name: 'screenfull',
  data() {
    return {
      isFullscreen: false
    }
  },
  mounted() {
    this.init()
  },
  beforeDestroy() {
    this.destroy()
  },
  methods: {
    click() {
      this.toggleFullScreen()
    },
    toggleFullScreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen()
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen()
        } else {
          this.$message({
            message: '您的浏览器版本不支持全屏，请升级替换！',
            type: 'warning'
          })
          return false
        }
      }
    },
    // change() {

    // },
    init() {
      document.addEventListener('fullscreenchange', (event) => {
        // document.fullscreenElement will point to the element that
        // is in fullscreen mode if there is one. If there isn't one,
        // the value of the property is null.
        if (document.fullscreenElement) {
          this.isFullscreen = true
          // console.log(`Element: ${document.fullscreenElement.id} entered full-screen mode.`)
        } else {
          this.isFullscreen = false
          // console.log('Leaving full-screen mode.')
        }
      })
    },
    destroy() {
      document.removeEventListener('fullscreenchange', (event) => {
      })
    }
  }
  //   click() {
  //     if (!screenfull.enabled) {
  //       this.$message({
  //         message: '您的浏览器版本不支持全屏，请升级替换！',
  //         type: 'warning'
  //       })
  //       return false
  //     }
  //     screenfull.toggle()
  //   },
  //   change() {
  //     this.isFullscreen = screenfull.isFullscreen
  //   },
  //   init() {
  //     if (screenfull.enabled) {
  //       screenfull.on('change', this.change)
  //     }
  //   },
  //   destroy() {
  //     if (screenfull.enabled) {
  //       screenfull.off('change', this.change)
  //     }
  //   }
  // }
}
</script>

<style lang='scss' scoped>
.screenfull {
  width: 20px !important;
  height: 20px !important;
  color: #fff;
  cursor: pointer;
  &:hover {
    color: #c4c4c4;
  }
}
</style>
