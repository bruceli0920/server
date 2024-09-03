import Vue from 'vue'
import { open } from '@/api/public'
import echarts from '@/utils/echarts' // import Echarts as per actual requirements

import { v4 as uuidv4 } from 'uuid'

Vue.prototype.$echarts = echarts
Vue.prototype.$open = open
Vue.prototype.$uuid = uuidv4
