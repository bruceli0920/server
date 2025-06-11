<template>
  <div class="task-platform">
    <div class="list-main">
      <div v-for="item,index in lists" :key="item.id" class="list-item" :class="{'row-last-item': (index + 1) % 5 === 0 }">
        <div class="item-top">
          <div class="info-name">{{ item.trainingName || '--' }}</div>
          <div class="info-date">活动时间：{{ setDate(item.startTime) }} - {{ setDate(item.endTime) }}</div>
        </div>
        <div class="item-center">
          活活动介：{{ item.describes || '--' }}
        </div>
        <div class="item-bottom">
          <div>组织单位：{{ item.unitName || '--' }}</div>
          <div>截止时间：{{ setDate(item.expirationTime) }}</div>
          <div class="info-status" @click="handleClick(item)">{{ getStatuLabel(item.trainingState) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { queryActivitiesApi } from '@/api/home'
import { mapGetters } from 'vuex'
import dayjs from 'dayjs'

// 1.报名中 2.已报名 3.参与中 4.已结束 5.未通过活动
const statusList = [
  { value: 1, label: '报名中' },
  { value: 2, label: '已报名' },
  { value: 3, label: '参与中' },
  { value: 4, label: '已结束' },
  { value: 5, label: '未通过活动' }
]
export default {
  components: {},
  data() {
    return {
      lists: [],
      loading: false
    }
  },
  computed: {
    ...mapGetters([
      'account'
    ]),
    isLogin() {
      console.log(this.$store?.state?.user?.userId)
      return !!`${this.$store?.state?.user?.userId ?? ''}`
    }
  },
  created() {
    this.getActivityList()
  },
  methods: {
    getActivityList() {
      this.lists = []
      queryActivitiesApi({ account: this.account })
        .then((res) => {
          if (res.code === 200) {
            // 1.报名中 2.已报名 3.参与中 4.已结束 5.未通过活动 状态4和5不显示
            this.lists = (res.data || []).filter(v => v.trainingState && v.trainingState < 4)
          }
        })
        .finally(() => {
          this.loading = false
        })
      //   this.lists = Array.from({ length: 18 }, (i, id) => {
      //     return { id: id + 1 }
      //   })
      console.log(this.lists, 'this.lists=this.lists')
    },
    setDate(dateStr) {
      return dayjs(dateStr).format('YYYY年MM月DD日') || '--年--月--日'
    },
    getStatuLabel(statu) {
      if (statu) {
        const statuObj = statusList.find(v => v.value === statu)
        return statuObj ? statuObj.label : '--'
      }
      return '--'
    },
    handleClick(item) {
      console.log(item)
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "~@/styles/variables.scss";
$color1: #09B28E;
$color2: #909399;
$color3: #E6A23C;
.task-platform {
    width: 100%;
    height: 100%;
    padding: 8px;
    overflow: auto;
    .list-main {
      height: 100%;
      width: 100%;
      .list-item {
        position: relative;
        width: calc((100% - 4 * 16px) / 5);
        height: 320px;
        min-width: 320px;
        margin-bottom: 16px;
        margin-right: 16px;
        padding: 0;
        display: inline-flex;
        flex-direction: column;
        justify-content: space-between;
        border: 1px solid #09B28E;
        &.row-last-item {
          margin-right: 0;
        }
        .item-top {
          flex: 1;
          background-color: $color3;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 8px;
          .info-name {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
          }
          .info-date {
            height: 28px;
            line-height: 28px;
            font-size: 14px;
            text-align: center;
            color: #ffffff;
            background: rgb(255, 255, 255, 0.4);
            border-radius: 10px;
          }
        }
        .item-center {
          position: relative;
          height: 50px;
          margin: 12px 6px;
          line-height: 24px;
          /*将元素内部的子元素按照垂直方向排列*/
          display: -webkit-box;
          -webkit-box-orient: vertical;
          overflow: hidden;
          /*设置盒子高度*/
          // height: 100%;
          -webkit-line-clamp: 2; // 限制元素内部的文本行数。
          text-overflow: ellipsis; // 将超出元素高度的文本内容显示为省略号
        }
        .item-bottom {
          position: relative;
          height: 60px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-top: 1px solid #09B28E;
          .info-status {
            position: absolute;
            bottom: 8px;
            right: 8px;
            border: 1px solid red;
            padding: 8px 12px;
            color: red;
            border-radius: 4px;
            cursor: pointer;
          }
        }
      }
    }
}
</style>
