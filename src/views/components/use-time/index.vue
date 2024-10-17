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
    },
    // 考试时长
    totalTime: {
      type: Number,
      default: 0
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
      // 考试时长（秒）
      const totalTime = this.totalTime * 60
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
        if (durationSecond >= totalTime) {
          clearInterval(this.currentDateTimeNum)
          this.value = this.showtime(totalTime)
        } else {
          currentTime = currentTime.add(1, 's')
        }
      }, 1000)
    },
    showtime(totalTime) {
      const hour = Math.floor(totalTime / (60 * 60)) // 计算小时
      const minute = Math.floor((totalTime % (60 * 60)) / 60) // 计算分钟
      const seconds = totalTime - (hour * 60 * 60) - (minute * 60) // 计算秒数
      const value =
        this.formTime(hour) +
        ':' +
        this.formTime(minute) +
        ':' +
        this.formTime(seconds)
      return value
    },
    formTime(time) {
      if (time < 10) {
        return `0${time}`
      }
      return `${time}`
    }
  }
}
</script>
