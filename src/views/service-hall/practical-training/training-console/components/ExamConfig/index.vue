<template>
  <div class="edit-right">
    <el-dialog
      :title="title"
      :visible="visiable"
      width="70%"
      :before-close="handleClose"
      custom-class="creatPop"
    >
      <el-form
        ref="exanForm"
        :model="tableForm"
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-table
          :show-header="false"
          :data="tableForm.tableData"
          style="width: 100%"
        >
          <el-table-column
            label="考题"
            prop="name"
          ><template slot-scope="scope">
            <span>课题{{ numToChinese(scope.row.titleIndex) }}：</span>
            {{ scope.row.name }}
          </template>
          </el-table-column>
          <el-table-column
            label="课题类型"
            prop="name"
          ><template slot-scope="scope">
            <span>课题类型：</span>
            {{ scope.row.topicTypeName }}
          </template>
          </el-table-column>

          <!-- <el-table-column width="180" label="参训人员" prop="name"
            ><template slot-scope="scope">
              <span>参训人员：</span>
              {{ scope.row.traineesNum }}人
            </template>
          </el-table-column> -->
          <el-table-column
            width="180"
            label="参与人员"
            prop="name"
          ><template slot-scope="scope">
            <span>参与人员：</span>
            {{ scope.row.operatorNum }}人
          </template>
          </el-table-column>
          <el-table-column label="" prop="time" width="400">
            <template slot-scope="scope">
              <!-- 非故障注入课题需要设置开始时间 v-if="scope.row.isInjectionFault == 2" -->
              <el-form-item
                label="开始时间："
                :prop="'tableData.' + scope.$index + '.time'"
                :rules="rules.time"
              >
                <el-date-picker
                  v-model="scope.row.time"
                  type="datetime"
                  placeholder="请选择时间"
                  format="yyyy-MM-dd HH:mm"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  popper-class="no-atTheMoment"
                />

                <!-- valueFormat: "yyyy-MM-dd HH:mm:ss", -->
              </el-form-item>
            </template>
          </el-table-column>
          <!-- <el-table-column width="60" align="right" label="课题类型" prop="">
          </el-table-column> -->
        </el-table>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <!-- v-loading="submitLoading"
          :disabled="disabledBtn" -->
        <el-button type="primary" @click="submit">开始活动</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getServerCurrentTime } from '@/api/task/index'
export default {
  name: '',
  props: {
    visiable: {
      type: Boolean
    },
    dataList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      title: '开始考试配置',
      disabledBtn: true,
      tableForm: { tableData: [{ name: 1 }, { name: 2 }, { name: 2 }] },
      rules: {
        time: [{ required: true, message: '请选择', trigger: 'change' }]
      }
    }
  },

  watch: {
    dataList: {
      handler(nval) {
        if (nval) {
          const _data = nval?.map((v) => {
            return { ...v, time: null }
          })

          this.$nextTick(() => {
            this.tableForm.tableData = _data
          })
        }
      },
      immediate: true
    }
  },
  created() {
    this.initData()
  },

  methods: {
    initData() {
      getServerCurrentTime().then(res => {
        this.tableForm.tableData.forEach(v => {
          v.time = res?.data?.currentTime ? `${res?.data?.currentTime}:00` : ''
        })
      })
    },
    numToChinese(num) {
      const chineseNumbers = [
        '一',
        '二',
        '三',
        '四',
        '五',
        '六',
        '七',
        '八',
        '九',
        '十'
      ]
      return chineseNumbers[num]
    },
    handleClose() {
      this.$emit('close', false)
    },

    submit() {
      this.$refs.exanForm.validate((valid) => {
        if (valid) {
          const data = [...this.tableForm.tableData] // 需要处理？？
          this.$emit('submitForm', data)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.edit-right {
  .creatPop {
  }
  .optBtn {
    margin-top: 1px;
  }

  .btns {
    margin: 40px 80px 30px 0px;
    display: flex;
    // justify-content: space-between;
  }
}

::v-deep .el-button {
  padding: 0 40px;
}

::v-deep.el-form-item {
  margin: 0;
}

.lastRow {
  ::v-deep .el-form-item__content {
    padding-top: 10px;
  }
}

</style>
<style lang="scss">
.no-atTheMoment {
  .el-picker-panel__footer {
    color: red;
    .el-button--mini {
      &:first-child {
        display: none;
      }
    }
  }
}
</style>

