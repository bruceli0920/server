<template>
  <div class="taskInfo">
    <el-dialog
      :title="title"
      :visible="visiable"
      width="80%"
      :before-close="handleClose"
      custom-class="creatPop"
      top="3vh"
    >
      <div class="activitycon">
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
              width="80"
            ></el-table-column>
            <el-table-column label="课题名称">
              <template slot-scope="scope">{{
                scope.row.topicName || "--"
              }}</template>
            </el-table-column>
            <el-table-column label="实训人员">
              <template slot-scope="scope">{{
                scope.row.userName || "--"
              }}</template>
            </el-table-column>
            <el-table-column label="评分状态" width="140">
              <template slot-scope="scope">{{
                scope.row.statusName || "--"
              }}</template>
            </el-table-column>
            <el-table-column label="分数">
              <template slot-scope="scope">{{
                (scope.row.studentScore ||scope.row.studentScore===0)?scope.row.studentScore:"--"
              }}</template>
            </el-table-column>
            <!-- <el-table-column label="评委人员" min-width="200">
              <template slot-scope="scope">{{ scope.row.judges }}</template>
            </el-table-column> -->
            <el-table-column label="操作" width="300">
              <template slot-scope="scope">
                <div>
                  <!--  NO_PUBLIC_RATED(0,"未发布评分"),
    IS_PUBLIC_RATED(1, "已发布评分"); -->
                  <el-button
                    size="mini"
                    v-if="scope.row.isPublicRating"
                    :disabled="scope.row.isPublicRating != 1"
                    type="text"
                    @click="setBack(scope.row)"
                    >撤回</el-button
                  >
                  <!-- :disabled="scope.row.ratingStatus != 2" -->
                  <el-button
                    v-if="!scope.row.isPublicRating"
                    size="mini"
                    :disabled="!scope.row.allhasScore"
                    type="text"
                    @click="submitScore(scope.row)"
                    >发布评分</el-button
                  >
                  <!-- ratingStatus ：0 未开始评分、1、待评分 2、已评分-->
                  <el-button
                    :disabled="!scope.row.allhasScore"
                    size="mini"
                    type="text"
                    @click="exportScore(scope.row)"
                    >导出评分</el-button
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Message } from "element-ui";
import api from "@/api/score/index.js";
import consoleApi from "@/api/console/index";
import { puclicDownloadExcel } from "@/api/public";
import { mapGetters } from "vuex";
export default {
  name: "",
  components: {},
  props: {
    visiable: { type: Boolean, default: false },
    selectionRows: {
      type: Array,
      default: () => [],
    },
    trainingId: {
      type: Number,
    },
  },

  computed: {
    id() {
      return this.$route.query.id;
    },

    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
    ]),
  },
  data() {
    return {
      title: "发布分数",
      loading: false,
      tableDataList: [],
    };
  },

  watch: {},

  methods: {
    handleClose() {
      this.$emit("close");
    },

    fetchActivityInfoById() {
      this.loading = true;
      const ids = this.selectionRows?.map((v) => v.id);

      if (this.trainingId) {
        const trainingInfo = {
          topicIds: ids?.length > 1 ? ids.join(",") : ids?.[0],
          // trainingId: this.trainingId,
          // roleId: this.nowRoleId,
          // userId: this.userId,
          // isPublicRating:1,//区别入口
        };
        api
          .publicScoringDetail(trainingInfo, true)
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.activityInfo = data;
              this.tableDataList = [];
              data.topicPracticeVos?.forEach((ele) => {
                const allhasScore = ele.traineesExamVoList?.every(
                  (v) => v.ratingStatus == 2
                );

                ele.traineesExamVoList?.forEach((e) => {
                  if (ele.topicId === e.topicId) {
                    this.tableDataList.push({
                      allhasScore: allhasScore,
                      isPublicRating: ele.isPublicRating,
                      topicId: ele.topicId,
                      topicName: ele.topicName,
                      studentScore: ele.studentScore,
                      trainingTopicPracticeId: e.trainingTopicPracticeId,
                      statusName: e.ratingStatusName,
                      ratingStatus: e.ratingStatus,
                      studentScore: e.studentScore,
                      userId: e.userId,
                      userName: e.userName,
                      judges: e.judges ? e.judges.join("、") : "--",
                    });
                  }
                });
              });
              // console.log(this.tableDataList);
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

      // console.log(this.rowArray);
    },
    ObjectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 1 || columnIndex == 5) {
        const _row = this.rowArray[rowIndex];
        const _col = _row ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      }
    },

    setBack(row) {
      // console.log(row);
      this.changeScoreStatus(row.topicId, 0);
    },
    submitScore(row) {
      this.$open("发布评分确认", "是否确认发布评分？", () => {
        this.changeScoreStatus(row.topicId, 1);
      });
    },
    // isPublic (1是发布评分  0是撤回发布)  传参topicId和isPublic
    changeScoreStatus(topicId, isPublic) {
      const params = {
        topicId,
        isPublic,
      };
      const text = isPublic ? "发布评分" : "撤回发布";
      consoleApi
        .changeScorePublicStatus(params)
        .then((res) => {
          const { msg, code, data } = res || {};
          // this.loading = false;
          if (code === 200) {
            this.fetchActivityInfoById();
            Message.success(msg || `${text}成功`);
          } else {
            Message.warning(msg || `系统异常`);
          }
        })
        .catch((err) => {
          Message.error(msg || `系统异常`);
        });
    },
    exportScore(row) {
      // trainingId  活动id
      // topicId 课题id
      const params = { trainingId: this.trainingId, topicId: row.topicId };
      // const params = { trainingId: 44, topicId: 54 };
      consoleApi
        .exportSocre(params)
        .then((res) => {
          // const { msg, code } = res || {};
          // if (code == 500) {
          //   Message.warning(msg || "系统异常");
          //   return;
          // }
          const { data, fileName } = res;
          if (data.type === "application/json")
            return this.$message.error("文件导出异常，请联系管理员");
          puclicDownloadExcel(data, fileName);
        })
        .catch((err) => {
          Message.error(err || `系统异常`);
        });
    },

    numToChinese(num) {
      const chineseNumbers = [
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "七",
        "八",
        "九",
        "十",
      ];
      return chineseNumbers[num];
    },
  },
  mounted() {
    this.fetchActivityInfoById();
  },
};
</script>

<style lang="scss" scoped>
::v-deep .test-paper-dialog {
  .el-dialog__body {
    height: calc(100% - 56px);
    background-color: #f1f8ff;
    overflow: auto;
  }
}
.taskInfo {
  .btns {
    margin-bottom: 20px;
    text-align: right;
  }
}

.activitycon {
  padding: 20px 0;
  display: flex;
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  padding-bottom: 48px;
  .table-info {
    width: 100%;
  }
  .innertable {
    margin-left: 52px;
  }

  .el-button {
    height: 28px;
  }
  .innercell {
    .left {
    }
  }

  .num {
    font-weight: 400;
    color: rgba(9, 178, 142, 0.9);
  }

  .opt {
    padding: 0 !important;
  }
}
</style>
