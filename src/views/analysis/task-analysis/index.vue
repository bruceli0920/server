<template>
  <div v-loading="loading" class="scoring-console">
    <div class="header">
      <div class="taskName">
        <!-- 活动名称: -->
        <el-select
          v-model="value"
          style="width: 380px"
          placeholder="请选择实训活动"
          clearable
          @change="handleTrainingIdChange"
        >
          <el-option
            v-for="item in taskOptions"
            :key="item.id"
            :label="item.trainingName"
            :value="item.trainingId"
          />
        </el-select>
      </div>
      <div class="btn-groups">
        <el-button type="primary" @click="handleSearch">查询</el-button>
        <el-button
          v-if="tableDataList && tableDataList.length > 0"
          type="primary"
          @click="handleExport"
        >导出分数</el-button>
      </div>
    </div>

    <div class="table-info">
      <el-table
        ref="multipleTable"
        :data="tableDataList"
        max-height="480"
        border
        :span-method="ObjectSpanMethod"
      >
        <el-table-column
          type="index"
          label="序号"
          width="100"
        />
        <el-table-column label="活动名称" :min-width="300">
          <template slot-scope="scope">{{
            scope.row.trainingName || "--"
          }}</template>
        </el-table-column>
        <el-table-column label="课题名称" :min-width="220">
          <template slot-scope="scope">{{
            scope.row.topicName || "--"
          }}</template>
        </el-table-column>

        <el-table-column label="实训人员姓名" :width="220">
          <template slot-scope="scope">{{
            scope.row.userName || "--"
          }}</template>
        </el-table-column>

        <el-table-column label="分数" :width="220">
          <template slot-scope="scope">{{
            scope.row.score || scope.row.score === 0 ? scope.row.score : "--"
          }}</template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import { Message } from 'element-ui'
import { mapGetters } from 'vuex'

import {
  findAllEndPublicTraining,
  findAllTrainerPointList,
  exportTrainingScore
} from '@/api/analysis.js'
import { puclicDownloadExcel } from '@/api/public'

export default {
  name: '',
  components: {},
  data() {
    return {
      taskOptions: [],
      value: '',
      loading: false,
      tableDataList: [],
      rowArray: [],
      pos: null,
      trainingIds: []
    }
  },
  mounted() {
    this.initData()
  },
  computed: {
    ...mapGetters([
      'userOrgName',
      'userName',
      'nowRoleId',
      'userOrgId',
      'userId'
    ])
  },
  methods: {
    async initData() {
      await this.getAllEndPublicTraining()
    },
    handleSearch() {
      this.getTableList()
    },
    handleExport() {
      this.exloading = true
      const params = { trainingIds: this.trainingIds?.join(',') }
      exportTrainingScore(params)
        .then((res) => {
          this.exloading = false
          const { data, fileName } = res
          if (data?.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
          puclicDownloadExcel(data, fileName)
        })
        .finally(() => {
          this.exloading = false
        })
    },

    handleTrainingIdChange(val) {
      // this.handleSearch();
      // if (val) {
      //   this.tableDataList = [];
      // }
      this.tableDataList = []
    },

    getTableList() {
      this.loading = true

      findAllTrainerPointList(this.value)
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            this.trainingIds = data?.map((v) => v.trainingId)

            this.dealTable(data)
          } else {
            Message.warning(msg)
          }
        })
        .catch((err) => {
          this.loading = false
        })
    },
    getAllEndPublicTraining() {
      findAllEndPublicTraining()
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            // this.taskOptions =[{trainingName:"全部",trainingId:'all'},...data];
            this.taskOptions = data
          } else {
            Message.warning(msg)
          }
        })
        .catch((err) => {
          this.loading = false
        })
    },

    getTrainingIdRowArray(data) {
      this.rowArray = []
      for (let i = 0; i < data.length; i++) {
        if (i == 0) {
          this.rowArray.push(1)
          this.pos = 0
        } else {
          if (
            data[i].trainingId === data[i - 1].trainingId &&
            data[i].trainingId
          ) {
            this.rowArray[this.pos] += 1
            this.rowArray.push(0)
          } else {
            this.rowArray.push(1)
            this.pos = i
          }
        }
      }
    },

    // 处理表格数据
    dealTable(tableData) {
      const getDate = [] // 存储新表格数据
      const topicIndex = [0] // 保存 topicId,课需要合并的值
      // let trainingIndex = [0]; // 课题需要合并的值
      let a // 活动，课题需要合并的行是所有类型的长度
      tableData.forEach((ele, index) => {
        if (ele.topicTrainerPointVoList && ele.topicTrainerPointVoList.length) {
          a = 0
          ele.topicTrainerPointVoList.forEach((subEle, i, topicData) => {
            if (subEle.practiceList && subEle.practiceList.length) {
              subEle.practiceList.forEach((ee, i, data) => {
                if (i === data.length - 1) {
                  topicIndex.push(data.length) // 把每一个类型下面数据长度存起来
                  a += data.length // 把所有类型下面的数据长度相加
                }
                getDate.push({
                  trainingId: ele.trainingId,
                  trainingName: ele.trainingName,
                  topicName: subEle.topicName,
                  userName: ee.userName,
                  score: ee.score
                })
              })
            }
          })
        }
      })

      this.getTrainingIdRowArray(getDate)

      // 看一下打印出来的规律,除去第一项,5是第一次需要合并的行
      // 第二次合并又是从第五行开始合并4行

      // [0, 2, 3, 2, 2]
      // 类型的数据存储规律也是一样,第一次合并2行
      // 第二次从2行开始,合并3行,以此类推
      // 根据这个规则,只需要给数据加上两个额外的属性控制是否合并就OK
      let k = 0

      topicIndex.forEach((v, i, nameArr) => {
        if (nameArr[i + 1]) {
          getDate[k].topicIndex = nameArr[i + 1]
          k += nameArr[i + 1]
        }
      })

      this.tableDataList = getDate
      this.getRowArray(getDate)
    },

    ObjectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 1) {
        const _row = this.rowArray[rowIndex]
        const _col = _row ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }

      if (columnIndex === 2) {
        if (row.topicIndex) {
          return [row.topicIndex, 1]
        } else {
          return [0, 0]
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.title-button {
  text-align: right;
  color: #09b28e;
  font-size: 18px;
  cursor: pointer;
}
.scoring-console {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 8px;
  background: #fff;
  overflow-y: auto;
  .header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin-bottom: 8px;
    .title-label {
      flex: 1;
    }
  }
  .btn-groups {
    margin-left: 20px;
  }
  // ::v-deep
  .table-info {
    flex: 1;
    ::v-deep .el-table .el-table__cell {
      padding: 0;
    }
    ::v-deep .el-table__body tr {
      height: 36px;
    }
    ::v-deep .el-table__body td {
      height: 36px;
    }
    ::v-deep .el-table--border .el-table__cell {
        border-bottom: 1px solid #EBEEF5;
    }
    ::v-deep .el-table th.el-table__cell.is-leaf {
        border-right: 1px solid #EBEEF5;
    }
  }
  ::v-deep .el-table td.el-table__cell,
  .el-table th.el-table__cell.is-leaf {
    border-bottom: 1px solid #ebeef5;
  }
}
</style>
