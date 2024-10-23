<template>
  <div class="media-player">
    <video :id="id" class="video-js" />
  </div>
</template>

<script>
import 'video.js/dist/video-js.css' // 引入video.js的css
import hls from 'videojs-contrib-hls' // 播放hls流需要的插件
import Vue from 'vue'
Vue.use(hls)
import Videojs from 'video.js' // 引入Videojs

export default {
  name: 'MediaPlayer',
  props: {
    id: {
      type: String,
      default: 'videoPlayer'
    },
    src: {
      type: String,
      require: true,
      default: ''
    },
    type: {
      type: String,
      default: 'application/x-mpegURL' // 告诉videojs,这是一个hls流, 默认hls流
    },
    config: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      // 播放器示例
      player: null,
      // 默认配置选项
      defaultOptions: {
        autoplay: true, // 设置自动播放
        muted: true, // 设置了它为true，才可实现自动播放,同时视频也被静音 （Chrome66及以上版本，禁止音视频的自动播放）
        preload: 'auto', // 预加载
        controls: true, // 显示播放的控件
        // fluid: true,
        techOrder: ['html5']
      },
      setIntervalNum: null
    }
  },
  computed: {
    // 传入配置选项，可以覆盖默认配置选项
    mediaPlayerOptions() {
      return { ...this.defaultOptions, ...this.config }
    }
  },
  mounted() {
    this.initVideo(this.src)
  },
  beforeDestroy() {
    if (this.player) {
      this.player.dispose()
    }
    if (this.setIntervalNum) {
      clearInterval(this.setIntervalNum)
    }
  },
  methods: {
    initVideo(nowPlayVideoUrl) {
      console.log(nowPlayVideoUrl, 'nowPlayVideoUrlnowPlayVideoUrl')
      // videojs的第一个参数表示的是，文档中video的id, 第二个参数options属性也可直接设置在video标签上
      this.player = Videojs(this.id, this.mediaPlayerOptions, this.onPlayerReady)
      this.player.src([
        {
          src: nowPlayVideoUrl,
          type: 'application/x-mpegURL'
        }
      ])
    },
    onPlayerReady() {
      this.player.on('loadedmetadata', () => {
        // 判断视频是否卡住，卡主30s重新load视频
        let reloadTimes = 0
        if (this.setIntervalNum) {
          clearInterval(this.setIntervalNum)
        }
        this.setIntervalNum = setInterval(() => {
          // 获取当前播放时间
          const curr = this.player.currentTime()
          // 直播流缓存的最新帧
          const buffer = this.player.buffered().end(0)
          // 计算延迟
          const delayTime = buffer - curr
          console.log('延迟时间为：', buffer, curr, delayTime)
          if (buffer === 0 || delayTime < 10) {
            // 重试加载直播流
            this.player.currentTime(Math.floor(curr) + 10000000)
            this.player.play()
            reloadTimes++
            console.log('重新加载：', reloadTimes)
            if (reloadTimes >= 10) {
              // 重新加载
              this.reloadVideo(this.src)
            }
          } else {
            reloadTimes = 0
          }
        }, 30000)
      })
      let seekingTimes = 0
      let waitingTimes = 0
      // 直播卡顿加载loading时候触发seeking
      this.player.on('seeking', () => {
        // 正在去拿视频流的路上
        seekingTimes++
        console.log('seeking', ++seekingTimes)
        if (seekingTimes >= 20) {
          this.reloadVideo(this.src)
        }
      })
      // 直播拿到视频流重新播放时出发seeked
      this.player.on('seeked', () => {
        seekingTimes = 0
        waitingTimes = 0
        // 已经拿到视频流,可以播放
        console.log('seeked')
      })

      // 每次卡顿都会出发waiting
      this.player.on('waiting', () => {
        waitingTimes++
        console.log('waiting', waitingTimes++)
      })
      // 处理错误事件
      this.player.on('error', (error) => {
        this.player.errorDisplay.close()
        // this.player.error('取流失败,请稍后再试！')
        this.$emit('on-error', { error, player: this.player })
      })
    },
    // 重新加载视频
    reloadVideo(nowPlayVideoUrl) {
      // 首先，停止当前视频的播放并清除播放列表
      this.player.pause()
      // this.player.clearTech()
      // 然后，更新视频源并重新加载播放器
      this.player.src({
        src: nowPlayVideoUrl,
        type: 'application/x-mpegURL'
        // provider: 'video'
      })
      // 最后，播放新的视频
      this.player.load()
      this.player.play()
    }
  }
}
</script>
<style lang="scss" scoped>
.media-player {
    width: 100%;
    height: 100%;
    .video-js {
        width: 100%;
        height: 100%;
    }
}
</style>
