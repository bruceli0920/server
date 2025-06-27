<template>
  <div class="addSubject">
    <div id="table" class="subject-table">
      <el-table
        :data="tableData"
        stripe
        row-key="id"
        :expand-row-keys="expands"
        :row-class-name="isShowIcon"
        height="100%"
        border
        @row-click="rowClick"
        @expand-change="handleExpandChange"
      >
        <el-table-column type="expand">
          <template slot-scope="props">
            <el-table :data="props.row.child" :show-header="false">
              <el-table-column prop="name" label="ID1" align="center">
                <template slot-scope="oscope">{{ oscope.row.name }}</template>
              </el-table-column>
              <el-table-column prop="name" label="ID2" align="center">
                <template slot-scope="oscope">{{
                  setTopicTypeName(oscope.row)
                }}</template>
              </el-table-column>
            </el-table>
          </template>
        </el-table-column>
        <el-table-column
          v-for="t in tableFileds"
          :key="t.prop"
          :label="t.label"
          :prop="t.prop"
          show-overflow-tooltip
          v-bind="t.columnConfig"
        >

          <template slot-scope="scope">
            <template v-if="t.slotName === 'taskTime'">
              <!-- {{
                `${scope.row.startTime || "--"} 至 ${scope.row.endTime || "--"}`
              }} -->

              <div>{{ setTaskTime(scope) }}</div>
            </template>

            <template v-else-if="t.slotName === 'isLockName'">
              {{ setLockName(scope.row) }}
            </template>

            <template v-else-if="t.slotName === 'auditorTime'">
              <div>
                {{ formatTime(scope.row.auditorTime) }}
              </div>
            </template>

            <template v-else-if="t.slotName === 'createTime'">
              <div>
                {{ formatTime(scope.row.auditorTime) }}
              </div>
            </template>
            <template v-else>
              {{ scope.row[t.prop] || "--" }}
            </template>
          </template>

          <!-- formatTime -->
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right" header-align="center">
          <template slot-scope="scope">
            <!-- <el-button size="mini" type="text" @click="handleAdd(scope.row)"
              >新增</el-button
            > -->
            <el-button
              size="mini"
              type="text"
              @click.stop="handleUpdate(scope.row, false)"
            >查看</el-button>
            <el-button
              v-if="scope.row.isLock !== 1"
              size="mini"
              type="text"
              @click.stop="handleUpdate(scope.row, true)"
            >编辑</el-button>
            <!-- <el-button
              size="mini"
              type="text"
              @click="openEndPOP(scope.row)"
            >结束</el-button> -->
          </template>
        </el-table-column>
      </el-table>
    </div>
    <base-pagination
      slot="footer"
      :total="total"
      @changePage="changePage"
      @changeSize="changeSize"
    />
    <!-- 弹窗 -->
    <template v-if="dialogVisible">
      <SubjectDialog
        :dialog-visible="dialogVisible"
        :detail-info="detailInfo"
        :title-data="titleData"
        @closeDialog="closeDialog"
      />
    </template>
  </div>
</template>

<script>
import api from '@/api/topic'
import basePagination from '@/components/basePagination/basePagination'
import SubjectDialog from './dialog/subjectDialog.vue'
import { mapGetters } from 'vuex'
import dayjs from 'dayjs'
import Api from '@/api/console/index.js'

export default {
  components: {
    basePagination,
    SubjectDialog
  },
  data() {
    return {
      topicTypeList: [],
      tableFileds: [
        { prop: 'trainingName', label: '活动名称',
          columnConfig: {
            align: 'left',
            minWidth: '300',
            headerAlign: 'center'
          }
        },
        {
          prop: 'statusName',
          label: '审批状态',
          columnConfig: { width: '110', align: 'center' },
          slotName: 'approveStatus'
        },
        {
          prop: 'trainingUnitName',
          label: '组织单位',
          columnConfig: { width: '220', align: 'center' }
        },
        { prop: 'createName', label: '组织人', columnConfig: { width: '170', align: 'center' }},
        {
          prop: 'createTime',
          label: '创建时间',
          columnConfig: { width: '220', align: 'center' },
          slotName: 'createTime'
        },
        { prop: 'auditor', label: '审批人', columnConfig: { width: '170', align: 'center' }},
        {
          prop: 'auditorTime',
          label: '审批时间',
          columnConfig: { width: '170', align: 'center' },
          slotName: 'auditorTime'
        },
        {
          prop: 'taskTime',
          label: '活动时间',
          slotName: 'taskTime',
          columnConfig: { width: '290', align: 'center' }
        }, // 包括开始结束时间
        {
          prop: 'isLock',
          label: '是否锁定',
          slotName: 'isLockName',
          columnConfig: { width: '140', align: 'center' }
        } // 包括开始结束时间
      ],
      tableData: [],
      expands: [],
      total: 0, // 总条数
      detailInfo: null, // 每条数据详情信息
      dialogVisible: false,
      titleData: null,
      pagination: {
        currentPage: 1, // 当前页
        pageSize: 10 // 每页记录数
      }
    }
  },
  computed: {
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId'])
  },
  mounted() {
    this.getTopicList()
    this.selectTrainingList()
  },
  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format('YYYY-MM-DD HH:mm') : ''
      return _time
    },
    setTaskTime(rowInfo) {
      const { row } = rowInfo
      const startTime = row.startTime
        ? dayjs(row.startTime).format('YYYY-MM-DD HH:mm')
        : '--'
      const endTime = row.endTime
        ? dayjs(row.endTime).format('YYYY-MM-DD HH:mm')
        : '--'
      return `${startTime} 至 ${endTime}`
    },
    getTopicList() {
      api.allTopicType().then((res) => {
        this.topicTypeList = res.data || []
      })
    },
    // 列表查询
    async selectTrainingList() {
      const params = {
        flag: '4', // 识 固定值
        status: '2',
        roleId: this.nowRoleId || '',
        trainingUnitCode: this.userOrgId || '',
        pageNum: this.pagination.currentPage || 1,
        pageSize: this.pagination.pageSize || 10
      }
      const { code, msg, data } = await api.selectTrainingList(params)
      if (code === 200) {
        this.total = data.total
        this.tableData = data.list
      }
    },
    handleAdd(row) {
      this.titleData = 0
      this.detailInfo = row
      this.dialogVisible = !this.dialogVisible
    },
    handleUpdate(row, flag) {
      api.allTopic(row?.id).then((res) => {
        if (res.code === 200) {
          this.$set(row, 'child', res.data)
          this.detailInfo = row
          if (flag) {
            this.titleData = 1
          } else {
            this.titleData = 2
          }
          this.dialogVisible = !this.dialogVisible
        } else {
          this.$message.warning(res.msg)
        }
      })
    },
    isShowIcon(row, index) {
      // console.log(row, "rowqwdfgh");
      // if (row.row.child.length > 0) {
      //   return "";
      // } else {
      //   return "hiderow";
      // }
    },
    rowClick(row, event, column) {
      api.allTopic(row?.id).then((res) => {
        if (res.code === 200) {
          this.$set(row, 'child', res.data)
        }
      })

      // var NoIndex = column.type.indexOf("expand");
      // if (NoIndex == 0 && row.child.length <= 0) {
      //   this.expands = [];
      //   return;
      // }
      // if (row.child.length > 0) {
      //   Array.prototype.remove = () => {
      //     let index = this.indexOf(val);
      //     if (index > -1) {
      //       this.splice(index, 1);
      //     }
      //     if (this.expands.indexOf(row.id) < 0) {
      //       this.expands.shift();
      //       this.expands.push(row.id);
      //     } else {
      //       this.expands.remove(row.id);
      //     }
      //   };
      // } else {
      //   return;
      // }
    },
    // 每页展示的条数
    changePage(page) {
      this.pagination.currentPage = page
      this.selectTrainingList()
    },

    // 修改页数
    changeSize(size) {
      this.pagination.pageSize = size
      this.selectTrainingList()
    },
    closeDialog() {
      this.dialogVisible = !this.dialogVisible
    },
    setTopicTypeName(row) {
      const select = this.topicTypeList.find((v) => v.id === row.topicTypeId)
      return select ? select.name : '--'
    },
    handleExpandChange(row, expandRows) {
      if (expandRows?.length) {
        api.allTopic(row?.id).then((res) => {
          if (res.code === 200) {
            this.$set(row, 'child', res.data)
          }
        })
      }
    },
    setLockName(row) {
      if (row.isLock === 1) return '锁定'
      if (row.isLock === 2) return '未锁定'
      return '--'
    },
    openEndPOP(row) {
      this.$open(
        '终止确认',
        '是否确认结束当前活动？',
        () => {
          Api
            .restrictTraining(row.id)
            .then((res) => {
              const { msg, code } = res || {}
              this.submitLoading = false
              if (code === 200) {
                this.$message.success(msg || '已结束活动')
                this.getTableList()
              } else {
                this.$message.warning(msg)
              }
            })
        }
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.addSubject {
  height: 100%;
  padding: 8px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  .subject-table {
    flex: 1;
    overflow: hidden;
    margin-bottom: 8px;
  }
}
::v-deep .el-table {
  max-height: unset !important;
}
::v-deep .el-table .cell {
  display: flex;
}
::v-deep .el-button {
  padding: 8px 16px !important;
}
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
</style>
<style>
#table .el-table_expanded-cell {
  padding: 0 !important;
  border-bottom: none;
}
.hiderow .el-table__expand-icon .el-icon {
  visibility: hidden !important;
}
</style>
