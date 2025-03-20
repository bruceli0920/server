<template>
  <div :id="id" class="base-chart" />
</template>

<script>
import * as echarts from 'echarts'
export default {
  name: 'BaseChart',
  props: {
    id: {
      type: String,
      default: 'base-chart-01'
    },
    options: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      chartDom: null,
      chart: null,
      defaultOptions: {}
    }
  },
  watch: {
    options: {
      handler() {
        if (this.chart) {
          this.chart.dispose()
          this.chartDom = null
          this.chart = null
        }
        this.initData()
      },
      deep: true
    }
  },
  mounted() {
    this.initData()
  },
  beforeDestroy() {
    if (this.chart) {
      this.chart.dispose()
    }
    window.removeEventListener('resize', this.chart.resize)
  },
  methods: {
    initData() {
      this.chartDom = document.getElementById(this.id)
      this.chart = echarts.init(this.chartDom)
      const options = { ...this.defaultOptions, ...this.options }
      this.chart.setOption(options)
      window.addEventListener('resize', this.chart.resize)
    }
  }
}
</script>

<style lang="scss" scoped>
.base-chart {}
</style>

