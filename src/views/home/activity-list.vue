<template>
  <div class="activity-list">
    <div class="activity-list-header">
      <div class="title">实训活动</div>
      <div class="title-button" @click="handleBack"><i class="el-icon-arrow-left" />返回</div>
    </div>
    <div class="activity-list-search">
      <ex-form
        ref="systemForm"
        :fields="searchFields"
        form-type="search"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        @on-search="handleSearch"
        @on-reset="handleReset"
      />
    </div>
    <div class="activity-list-content">
      <div v-for="(item, index) in lists" :key="index" class="list-item" @click="handleClick(item)">
        <div class="item-content">{{ item.trainingName }}</div>
        <div class="item-content">组织单位：{{ item.trainingUnitName }}</div>
        <div class="item-time">活动时间：{{formatTime(item.startTime)}}至{{formatTime(item.endTime)}}</div>
      </div>
    </div>
    <div class="activity-list-footer">
      <el-pagination
        :current-page.sync="pageInfo.currentPage"
        :page-sizes="[10, 20, 30, 40]"
        :page-size.sync="pageInfo.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script>
import { encrypt, decrypt } from '@/utils/sm4'
import { listTrainessApi, queryCompanyCode } from '@/api/home'
import dayjs from 'dayjs'
const listingStatusOptions = [
  { value: '', label: '全部' },
  { value: '0', label: '已下架' },
  { value: '1', label: '已上架' }
]
export default {
  name: '',
  data() {
    return {
      searchFields: [
        // { span: 4, prop: 'trainingStatus', label: '活动状态', minWidth: '220', type: 'select', options: listingStatusOptions, config: { filterable: true }},
        { span: 4, prop: 'trainingUnitCode', label: '组织单位', minWidth: '180', type: 'select', options: [], config: { filterable: true }},
        { span: 4, prop: 'trainingName', label: '', minWidth: '180', type: 'input', labelWidth: '40px', config: { placeholder: '请输入关键字' }}
      ],
      searchData: {
        // trainingStatus: '',
        trainingUnitCode: '',
        trainingName: '',
      },
      pageInfo: {
        currentPage: 1,
        pageSize: 10
      },
      lists: [],
      total: 0
    }
  },
  mounted() {
    this.getCompanyList()
    this.getActivityList()
  },
  methods: {
    // 获取公司列表
    getCompanyList() {
      queryCompanyCode().then(res => {
        const forstItem = {
          label: '全部',
          value: ''
        }
        const allItem = (res.data || []).map(v => {
          return { ...v, value: v.unitCode, label: v.unitName }
        })
        this.searchFields[0].options = [forstItem, ...allItem]
      })
    },
    // 获取活动列表
    getActivityList() {
      const { pageInfo } = this
      const params = {
        ...this.searchData,
        pageNum: pageInfo.currentPage,
        pageSize: pageInfo.pageSize
      }
      listTrainessApi(params).then(res => {
        this.total = res.data?.total || 0
        this.lists = (res.data?.list || []).map(v => {
          const releaseTime = dayjs(v.createTime).format('YYYY-MM-DD')
          return { ...v, releaseTime }
        })
        // this.lists = [
        //   { content: '技术中心开展的交换系统实操培训在保障中取得实效', time: '2024-04-17' },
        //   { content: '设备中心团支部开展与电促会联建活动', time: '2024-04-17' },
        //   { content: '设备中心顺利完成办公区高压预防性实验相关检修', time: '2024-04-17' },
        //   { content: '南网数字化部到公司技术中心进行调研交流', time: '2024-04-17' },
        //   { content: '调控中心组织开展国产数据库交流', time: '2024-04-17' },
        //   { content: '技术中心开展的交换系统实操培训在保障中取得实效', time: '2024-04-17' },
        //   { content: '设备中心团支部开展与电促会联建活动', time: '2024-04-17' },
        //   { content: '设备中心顺利完成办公区高压预防性实验相关检修', time: '2024-04-17' },
        //   { content: '南网数字化部到公司技术中心进行调研交流', time: '2024-04-17' },
        //   { content: '调控中心组织开展国产数据库交流', time: '2024-04-17' },
        //   { content: '技术中心开展的交换系统实操培训在保障中取得实效', time: '2024-04-17' },
        //   { content: '设备中心团支部开展与电促会联建活动', time: '2024-04-17' },
        //   { content: '设备中心顺利完成办公区高压预防性实验相关检修', time: '2024-04-17' },
        //   { content: '南网数字化部到公司技术中心进行调研交流', time: '2024-04-17' },
        //   { content: '调控中心组织开展国产数据库交流', time: '2024-04-17' }
        // ]
      }).catch(err => {
        console.error(err, '44444444444')
      })
    },
    handleBack() {
      this.$router.go(-1)
    },
    handleClick(item) {
      this.$router.push({
        path: '/activitydetail',
        query: {
          id: item.id || '123'
        }
      })
    },
    handleSearch() {
      this.getActivityList()
    },
    handleReset() {
      this.getActivityList()
    },
    handleSizeChange(data) {
      this.getActivityList()
    },
    handleCurrentChange(data) {
      this.getActivityList()
    },
    formatTime(timeStamp) {
      return dayjs(timeStamp).format('YYYY-MM-DD')
    }
  }
}
</script>

<style lang="scss" scoped>
.activity-list {
    padding: 16px;
    display: flex;
    flex-direction: column;
    height: 100%;
    margin: 0 12%;
    .activity-list-header {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 40px;
        &::before {
            content: ' ';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            width: 10px;
            height: 22px;
            background-color: #09B28E;
        }
        .title {
            margin-left: 20px;
            font-size: 18px;
        }
        .title-button {
            color: #09B28E;
            font-size: 18px;
            cursor: pointer;
        }
    }
    .activity-list-search {
      margin-bottom: 24px;
    }
    .activity-list-content {
        flex: 1;
        overflow: auto;
        .list-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px dashed #dcdfe6;
            height: 65px;
            margin-left: 28px;
            margin-right: 28px;
            color: #333333;
            font-size: 16px;
            position: relative;
            cursor: pointer;
            &::before {
                content: ' ';
                position: absolute;
                top: 50%;
                left: 0;
                transform: translateY(-50%);
                width: 16px;
                height: 16px;
                background-color: #09B28E;
            }
            .item-content {
                margin-left: 28px;
                width: 30%;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }
            .item-time {
              white-space: nowrap;
            }
        }
    }
    .activity-list-footer {
      text-align: right;
      margin-top: 16px;
    }
}
</style>
