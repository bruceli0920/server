<template>
    <div class="line-chart" :id="id"></div>
</template>

<script>
import * as echarts from 'echarts'
export default {
    name: 'LineChart',
    props: {
        id: {
            type: String,
            default: 'line-chart-01'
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
    mounted() {
        this.initData()
    },
    methods: {
        initData() {
            this.chartDom = document.getElementById(this.id)
            this.chart = echarts.init(this.chartDom)
            const options = {...this.defaultOptions, ...this.options}
            this.chart.setOption(options)
            window.addEventListener('resize', this.chart.resize)
        },
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.chart.resize)
    }
}
</script>

<style lang="scss" scoped>
.line-chart {}
</style>

