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
        controls: true // 显示播放的控件
      }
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
      console.log('销毁播放器..')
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
      console.log(this.player, '当前播放器')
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
