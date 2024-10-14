<template>
  <div class="use-time">
    {{ value }}
  </div>
</template>

<script>
import dayjs from 'dayjs'
export default {
  name: 'UseTime',
  props: {
    // 当前时间
    currentTime: {
      type: String,
      default: ''
    },
    // 开始时间
    startTime: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      currentDateTimeNum: null,
      value: '--'
    }
  },
  created() {
    this.initData()
  },
  beforeDestroy() {
    if (this.currentDateTimeNum) {
      clearInterval(this.currentDateTimeNum)
    }
  },
  methods: {
    initData() {
      if (!this.startTime) return
      // 设置当前时间
      let currentTime = this.currentTime ? dayjs(this.currentTime) : dayjs()
      this.currentDateTimeNum = setInterval(() => {
        const startTime = dayjs(this.startTime)
        const durationHour = currentTime.diff(startTime, 'hours') // 距离时间小时
        const durationMinutes = currentTime.diff(startTime, 'minutes') // 距离时间分钟
        const durationSecond = currentTime.diff(startTime, 'second') // 距离时间秒
        let totalHour = durationHour == 0 ? 0 : durationHour
        let totalMin = durationMinutes - durationHour * 60
        let totalSecond = durationSecond - durationMinutes * 60
        totalHour = totalHour < 10 ? `0${totalHour}` : totalHour
        totalMin = totalMin < 10 ? `0${totalMin}` : totalMin
        totalSecond = totalSecond < 10 ? `0${totalSecond}` : totalSecond
        this.value = `${totalHour || '00'}:${totalMin || '00'}:${totalSecond || '00'}`
        currentTime = currentTime.add(1, 's')
      }, 1000)
    }
  }
}
</script>
