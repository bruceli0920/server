<template>
  <div class="scoring-console" v-loading="loading">
    <div class="header">
      <div class="title-label">
        <span>活动名称: {{ activityInfo.trainingName || "" }}</span>
      </div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <BasicInfo
      :activityInfo="activityInfo"
      @fetchInfos="fetchActivityInfoById"
      :optionList="tableData"
    ></BasicInfo>
    <div class="btn-groups">
      <el-button type="primary" @click="batchExportTest">导出试卷</el-button>
      <el-button type="primary" @click="handleExportAnswer"
        >导出参考答案</el-button
      >
      <el-button type="primary" @click="handleExportScore">导出评分</el-button>
    </div>
    <div class="table-info">
      <el-table
        ref="multipleTable"
        :data="tableDataList"
        max-height="480"
        border
        :span-method="ObjectSpanMethod"
        @selection-change="handleTableChange"
      >
        <el-table-column
          type="selection"
          label="序号"
          width="55"
        ></el-table-column>
        <el-table-column
          type="index"
          label="序号"
          width="100"
        ></el-table-column>
        <el-table-column label="课题名称" min-width="360">
          <template slot-scope="scope">{{
            scope.row.topicName || "--"
          }}</template>
        </el-table-column>
        <el-table-column label="实训人员" min-width="220">
          <template slot-scope="scope">{{
            scope.row.account || "--"
          }}</template>
        </el-table-column>
        <!-- <el-table-column label="实训人员">
          <template slot-scope="scope">{{
            scope.row.userName || "--"
          }}</template>
        </el-table-column> -->
        <el-table-column v-if="isAdmin" label="评分状态" width="220">
          <template slot-scope="scope">
            <span :class="`color-${scope.row.ratingStatus}`">{{
              scope.row.statusName || "--"
            }}</span>
          </template>
        </el-table-column>
        <!-- 平台管理员 或者 实训管理员 显示平局分 -->
        <el-table-column v-if="isAdmin" label="得分" width="180">
          <template slot-scope="scope">{{
            scope.row.studentScore || scope.row.studentScore === 0
              ? scope.row.studentScore
              : "--"
          }}</template>
        </el-table-column>
        <el-table-column
          v-for="scoreItem in judgeScoresColumn"
          :key="scoreItem.prop"
          :label="scoreItem.label"
          :width="180"
        >
          <template slot-scope="scope">
            <template v-if="scope.row[scoreItem.prop] || scope.row[scoreItem.prop] == 0">{{scope.row[scoreItem.prop]}}</template>
            <span v-else class="color-1">不参与评分</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="320" fixed="right">
          <template slot-scope="scope">
            <!-- 0-未开始评分 1-待评分 2-已评分 评委和管理人员进入不同页面 !scope.row.ratingStatus -->
            <el-button
              :disabled="setDetailDisabled(scope.row) "
              size="mini"
              type="text"
              @click="handleRowDetail(scope.row)"
              >评分详情</el-button
            >
            <el-button
              :disabled="!scope.row.ratingStatus && false"
              size="mini"
              type="text"
              @click="handleExportTest(scope.row)"
              >导出试卷</el-button
            >
            <el-button
              :disabled="!(scope.row.ratingStatus == 2)"
              size="mini"
              type="text"
              @click="handleExportScore(scope.row, true)"
              >导出评分</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-dialog append-to-body title="答题详情" :fullscreen="true" :visible.sync="dialogVisible" custom-class="scoring-detail" center :show-close="false">
      <template #title>
        <div class="dialog-title"></div>
      </template>
      <scoring-detail v-if="dialogVisible" :data="currentRow" @on-close="handleClose"></scoring-detail>
    </el-dialog>
  </div>
</template>

<script>
import BasicInfo from "./components/BasicInfo/index.vue";
import ScoringDetail from "./scoringDetail.vue";
import { Message } from "element-ui";
import { mapGetters } from "vuex";
import api from "@/api/score/index.js";
import { puclicDownloadExcel, puclicDownloadUrl } from "@/api/public";
import { formatTimee } from "@/utils/index";

export default {
  name: "",
  components: { BasicInfo, ScoringDetail },
  data() {
    return {
      formatTimee,
      loading: false,
      tableData: [], //任务下拉列表
      activityInfo: {},
      pagination: {
        currentPage: 1, //当前页
        pageSize: 500, //每页记录数
      },
      tableDataList: [],
      rowArray: [],
      pos: null,
      selectionRows: [],
      dialogVisible: false,
      currentRow: null
    };
  },
  mounted() {
    this.initData();
  },
  computed: {
    id() {
      return this.$route.query.trainingId;
    },
    topicIds() {
      return this.$route.query.topicIds;
    },
    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
    ]),
    isAdmin() {
      // 11-系统管理员 12-单位管理员 13-活动管理员 14-单位领导
      const nowRoleIdNum = Number(this.nowRoleId)
      return nowRoleIdNum === 11 || nowRoleIdNum === 12 || nowRoleIdNum === 13 || nowRoleIdNum === 14
    },
    judgeScoresColumn() {
      // 获取所有的评委
      const allJudgeList = this.tableDataList?.map(v => v.judgeScores)?.flat()?.map(v => {
        return { judgeName: v.judgeName, judgeId: v.judgeId }
      })
      // 评委去重
      const judgeList = allJudgeList.filter((j ,index) => {
        const selectIndex = allJudgeList.findIndex(a => a.judgeId === j.judgeId)
        return selectIndex === index
      })
      return judgeList.map((v, sIndex) => {
        const label = `评委(${v.judgeName || "--"})`;
        const prop = `studentScore${v.judgeId}`;
        return { label, prop, with: 220 };
      });
    },
  },
  methods: {
    handleBack() {
      // this.$router.push("/sxfwdt/wdsx/sxpftlist");
      this.$router.go(-1);
    },
    async initData() {
      // const _tableData = await this.getTableList();
      // if (!this.id) {
      //   await this.fetchActivityInfoById(_tableData?.[0]?.value);
      // } else {

      // }

      await this.fetchActivityInfoById(this.id);
    },
    async getTableList() {
      this.loading = true;
      this.loading = false;
      const params = {
        roleId: this.nowRoleId,
        userId: this.userId,
        pageNum: this.pagination.currentPage,
        pageSize: this.pagination.pageSize,
      };

      const res = await api.queryScoringtables(params);
      this.loading = false;
      const { msg, code, data } = res || {};
      if (code === 200) {
        this.total = data.total;
        const _tableData = data?.list?.map((v) => {
          return { label: v.trainingName, value: v.id };
        });
        this.tableData = _tableData || [];
        return _tableData;
      } else {
        Message.warning(msg);
      }

      return;
    },
    fetchActivityInfoById(id) {
      this.loading = true;
      // this.loading = false;
      if (this.id) {
        const trainingInfo = {
          topicIds: this.topicIds,
          trainingId: this.id,
          roleId: this.nowRoleId,
          userId: this.userId,
          isPublicRating: 0,
        };
        api
          .scoringTableDetail(trainingInfo, true)
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.activityInfo = data;
              this.tableDataList = [];
              data.topicPracticeVos?.forEach((ele) => {
                ele.traineesExamVoList?.forEach((e) => {
                  e.judgeScores = e.judgeScores
                    ? e.judgeScores
                    : [
                        // {
                        //   score: 80,
                        //   judgeName: '张三'
                        // },
                        // {
                        //   score: 85,
                        //   judgeName: '李四'
                        // },
                        // {
                        //   score: 90,
                        //   judgeName: '王五'
                        // },
                      ];
                  if (ele.topicId === e.topicId) {
                    const scoreMap = {};
                    e.judgeScores.forEach((s, sIndex) => {
                      const prop = `studentScore${s.judgeId}`;
                      scoreMap[prop] = s.score || s.score == 0 ? s.score : "--";
                    });
                    this.tableDataList.push({
                      topicId: ele.topicId,
                      topicName: ele.topicName,
                      trainingTopicPracticeId: e.trainingTopicPracticeId,
                      statusName: e.ratingStatusName,
                      studentScore: e.studentScore,
                      userId: e.userId,
                      userName: e.userName,
                      ratingStatus: e.ratingStatus,
                      account: e.account,
                      judgeScores: e.judgeScores,
                      ...scoreMap,
                    });
                  }
                });
              });
              this.getRowArray(this.tableDataList);
            } else {
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },
    handleRowDetail(row) {
      // 窗口模式
      this.currentRow = row
      this.dialogVisible = true
      // 页面模式
      // this.$router.push({
      //   path: "/nomenubackend/pfym",
      //   query: {
      //     id: row.trainingTopicPracticeId || "",
      //   },
      // });
    },
    getRowArray(data) {
      this.rowArray = [];
      for (let i = 0; i < data.length; i++) {
        if (i == 0) {
          this.rowArray.push(1);
          this.pos = 0;
        } else {
          if (data[i].topicId === data[i - 1].topicId && data[i].topicId) {
            this.rowArray[this.pos] += 1;
            this.rowArray.push(0);
          } else {
            this.rowArray.push(1);
            this.pos = i;
          }
        }
      }
    },
    ObjectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 2) {
        const _row = this.rowArray[rowIndex];
        const _col = _row ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      }
    },
    // 单个导出学生答案
    handleExportTest(row) {
      const params = {
        trainingId: Number(this.id),
        topicId: row.topicId,
        userId: row.userId,
      }
      this.loading = true;
      api
        .exportStudentAnswer(params)
        .then((res) => {
          const { data, fileName } = res;
          if (data.type === "application/json")
            return this.$message.error("文件导出异常，请联系管理员");
          puclicDownloadExcel(data, fileName);
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 批量导出学生答案
    batchExportTest() {
      if (!this.selectionRows.length)
        return this.$message.warning("请选择实训人员");
      // 任何情况下都可以导出试卷
      // const needRows = this.selectionRows.filter((v) => v.ratingStatus);
      const needRows = this.selectionRows.filter((v) => v);
      // if (!needRows.length)
      //   return this.$message.warning(
      //     "请选择评分状态为待评分和已评分的实训人员"
      //   );
      const params = [];
      needRows.forEach((v) => {
        params.push({
          trainingId: Number(this.id),
          topicId: v.topicId,
          userId: v.userId,
        });
      });
      this.loading = true;
      // api
      //   .exportStudentAnswers(params)
      //   .then((res) => {
      //     console.log(res, 'uuuuuuu')
      //     const { data, fileName } = res;
      //     if (data.type === "application/json")
      //       return this.$message.error("文件导出异常，请联系管理员");
      //     puclicDownloadExcel(data, fileName);
      //   })
      //   .finally(() => {
      //     this.loading = false;
      //   });
      api
        .exportStudentAnswersNew(params)
        .then((res) => {
          // this.loading = false;
          const { data, fileName } = res;
          const filePath = data.replace(/\\/g, '\/')
          puclicDownloadUrl({ 
            url: '/down/downloadZip', 
            dir: '/cloud',
            params: `filePath=${filePath}`
          })
          // window.open(`${window.location.protocol}//${window.location.host}/cloud/down/downloadZip?filePath=${filePath}`, '_blank')
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 批量导出答案
    handleExportAnswer() {
      if (!this.selectionRows.length)
        return this.$message.warning("请选择实训人员");
      const topicIdList = [];
      this.selectionRows.forEach((v) => {
        if (v.topicId && topicIdList.indexOf(v.topicId) === -1) {
          topicIdList.push(v.topicId);
        }
      });
      const params = {
        trainingId: this.id,
        topicIds: topicIdList.join(","),
      };
      this.loading = true;
      api
        .exportAnswers(params)
        .then((res) => {
          const { data, fileName } = res;
          if (data.type === "application/json")
            return this.$message.error("文件导出异常，请联系管理员");
          puclicDownloadExcel(data, fileName);
        })
        .finally(() => {
          this.loading = false;
        });
    },
    // 导出评分
    handleExportScore(row, singleFlag) {
      let userScoreByJudgeList = [];
      if (!singleFlag) {
        if (!this.selectionRows.length)
          return this.$message.warning("请选择实训人员");
        const needRows = this.selectionRows.filter((v) => v.ratingStatus == 2);
        if (!needRows.length)
          return this.$message.warning("请选择评分状态为已评分的实训人员");

        needRows.forEach((v) => {
          userScoreByJudgeList.push({
            // trainingId: Number(this.id),
            topicId: v.topicId,
            userId: v.userId,
          });
        });
      } else {
        userScoreByJudgeList = [{ topicId: row.topicId, userId: row.userId }];
      }

      // this.loading = true;

      const params = {
        trainingId: Number(this.id),
        userId: this.userId,
        roleId: this.nowRoleId,
        userScoreByJudgeList,
      };

      api
        .exportTrainingScoreByJudges(params)
        .then((res) => {
          const { data, fileName } = res;
          if (data.type === "application/json")
            return this.$message.error("文件导出异常，请联系管理员");
          puclicDownloadExcel(data, fileName);
        })
        .finally(() => {
          this.loading = false;
        });
    },
    handleTableChange(selection) {
      this.selectionRows = selection;
    },
    // 设置评分详情按钮禁用状态
    setDetailDisabled(row) {
      // ratingStatus 0-未开始评分 1-待评分 2-已评分 课题状态
      if (row.ratingStatus == 0) return true
      // 如果是评委 且课题已经发布评分 isPublicRating(0,"未发布评分"),(1, "已发布评分")
      if (Number(this.nowRoleId) === 15 && row.isPublicRating == 1) return true
      return false
    },
    handleClose() {
      this.dialogVisible = false
      this.initData()
    }
  },
};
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
  padding: 16px;
  background: #fff;
  overflow-y: auto;
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title-label {
      flex: 1;
    }
  }
  .btn-groups {
    margin-top: 8px;
    margin-bottom: 8px;
  }
  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    padding-top: 8px;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
  .table-info {
    flex: 1;
  }
  ::v-deep .el-table td.el-table__cell,
  .el-table th.el-table__cell.is-leaf {
    border-bottom: 1px solid #ebeef5;
  }
  .color-1 {
    color: #f56c6c;
  }
  .color-2 {
    color: #67a23c;
  }
}
::v-deep .scoring-detail {
    display: flex;
    flex-direction: column;
    .el-dialog__header {
        border-bottom: none;
        height: 0;
        padding: 0;
    }
    .el-dialog__body {
        height: calc(100% - 5px);
        background-color: #12171e;
        padding: 0 16px;
        background: transparent;
    }
    .el-dialog__wrapper {}
}
::v-deep .el-table {
  // max-height: unset !important;
}
</style>
