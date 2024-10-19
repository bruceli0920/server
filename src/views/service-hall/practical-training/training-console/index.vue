<template>
  <div v-loading="loading" class="training-console">
    <BasicInfo
      :activity-info="activityInfo"
      :option-list="tableData"
      @fetchInfos="fetchActivityInfoById"
    />

    <TaskConfig
      :activity-info="activityInfo"
      :task-info="taskInfo"
      @updataInfos="updataInfos"
    />

    <!-- <ExamConfig :visiable="visiable"></ExamConfig> -->
  </div>
</template>
<script>
import ExamConfig from './components/ExamConfig'
import BasicInfo from './components/BasicInfo/index.vue'
import TaskConfig from './components/TaskConfig/index.vue'
import { Message } from 'element-ui'
import { mapGetters } from 'vuex'
import { getActivitiesList } from '@/api/activityAudit.js'
import api from '@/api/topic/index.js'
export default {
  name: '',
  components: { ExamConfig, BasicInfo, TaskConfig },
  data() {
    return {
      visiable: false,
      loading: false,
      tableData: [], // 任务下拉列表
      activityInfo: {},
      taskInfo: []
      // curRow: {},
    }
  },
  mounted() {
    this.initData()
  },
  computed: {
    id() {
      return this.$route.query.id
    },
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  methods: {
    async initData() {
      await this.getTableList()
    },
    updataInfos(id) {
      this.fetchActivityInfoById(id)
    },
    async getTableList() {
      this.loading = true
      // const { currentPage, pageSize } = this.pageInfo;
      // this.loading = false;
      // this.tableData = [{ id: 1, status: 1 }];
      const params = {
        roleId: this.nowRoleId,
        trainingUnitCode: '' + this.userOrgId,
        pageNum: 1,
        pageSize: 9999,
        status: '5',
        flag: 3,
        name: ''
      }
      const res = await getActivitiesList(params)
      this.loading = false
      const { msg, code, data } = res || {}

      if (code === 200) {
        this.total = data.total
        // data?.list?
        const _tableData = data?.list?.map((v) => {
          return { label: v.trainingName, value: v.id }
        })

        this.tableData = _tableData || []
        return _tableData
      } else {
        Message.warning(msg)
      }
    },
    fetchActivityInfoById(id) {
      this.loading = true
      // this.loading = false;
      if (id) {
        api
          .trainingconfigdetails(id, 1)
          .then((res) => {
            const { msg, code, data } = res || {}
            this.loading = false
            if (code === 200) {
              this.activityInfo = data

              this.taskInfo = data?.topicVos?.filter(
                (v, index) => {
                  v.titleIndex = index
                  return v.answerSwitch !== 2
                }
              ) // 培训类不展示 0802佳明通知
            } else {
              Message.warning(msg)
            }
          })
          .catch((err) => {
            this.loading = false
          })
      }
    },
    handleClose() {}
  }
}
</script>
<style lang="scss" scoped>
.training-console {
  margin: 0 20px;
  padding: 24px;
  background: #fff;
  overflow-y: auto;
  height: 100%;
  ::v-deep .el-table__body {
    width: 100% !important;
    // padding-top: 20px;
  }
}
</style>
