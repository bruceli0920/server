<template>
  <div class="taskInfo">
    <div class="btns">
      <el-row>
        <el-button
          type="primary"
          :disabled="paperDisabled"
          @click="generatExamPapers"
          :loading="paperLoading"
          >生成试卷</el-button
        >
        <el-button
          :disabled="startTraingDisabled"
          type="primary"
          @click="handleExam(selectionRows)"
          :loading="examLoading"
          >开始实训</el-button
        >

        <el-button
          type="primary"
          :disabled="traingStatusDisabled"
          @click="handleExamStatus(selectionRows)"
          >实训状态</el-button
        >
        <div class="spilt-btn-line"></div>
        <el-button type="primary" @click="jumpScreen">观赛大屏</el-button>
        <el-button type="primary" @click="jumpToScore">评分台</el-button>
        <el-button
          type="primary"
          :disabled="submitScoreDisabled"
          @click="popScore"
          >发布评分</el-button
        >
      </el-row>
    </div>
    <CardTitle title="活动配置"></CardTitle>
    <div class="activitycon">
      <el-table
        @selection-change="handleSelectionChange"
        :show-header="false"
        :data="taskInfo"
        style="width: 100%"
        row-key="id"
      >
        <el-table-column
          type="selection"
          width="55"
          :selectable="selectableFunc"
        >
        </el-table-column>

        <el-table-column prop="sceneVos" type="expand">
          <template slot-scope="props">
            <div>
              <el-table
                :data="props.row.tbTraineesDtos"
                row-key="id"
                class="innertable"
              >
                <el-table-column
                  v-for="(column, idx) in tableFileds"
                  :key="idx"
                  :label="column.label"
                  :prop="column.prop"
                >
                </el-table-column>

                <el-table-column label="开始时间" prop="dataTime">
                  <template slot-scope="scope">
                    {{ formatTimee(scope.row.dataTime) || "-" }}
                  </template>
                </el-table-column>
                <el-table-column label="结束时间" prop="studentEndTime">
                  <template slot-scope="scope">
                    {{ formatTimee(scope.row.studentEndTime) || "-" }}
                  </template>
                </el-table-column>
                <el-table-column width="240" label="环境配置" prop="name"
                  ><template slot-scope="scope">
                    <el-button
                      type="primary"
                      size="small"
                      @click="openEnvPop(scope.row)"
                      >查看</el-button
                    >
                  </template>
                </el-table-column>
              </el-table>

              <el-table
                :data="props.row.sceneVos"
                row-key="id"
                class="innertable"
              >
                <el-table-column label="场景信息" prop="name">
                </el-table-column>
                <el-table-column width="480" label="评委" prop="judgeList">
                  <template slot-scope="scope">
                    <div>{{ scope.row.judgeList.join(", ") }}</div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </template>
        </el-table-column>

        <el-table-column width="360" label="课题" prop="name"
          ><template slot-scope="scope">
            <span>课题{{ numToChinese(scope.$index) }}：</span>
            {{ scope.row.name }}
          </template>
        </el-table-column>

        <el-table-column width="660" label="参训人员" prop="name"
          ><template slot-scope="scope">
            <div class="innercell">
              <div class="left">
                <div>
                  <span>参训人员：</span>
                  <span class="num"> {{ scope.row.traineesNum || 0 }}人</span>
                </div>
                <div>
                  <span>参与人员：</span>
                  <span class="num"> {{ scope.row.operatorNum || 0 }}人</span>
                </div>
                <div>
                  <span>评委:</span>
                  <span class="num"> {{ scope.row.judgesNum || 0 }}人</span>
                </div>
              </div>

              <div class="right">
                <span>课题状态:</span>
                <span class="num"> {{ scope.row.statusName || "--" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column width="410" label="btn" prop="name"
          ><template slot-scope="scope">
            <div v-if="!(scope.row.status == 5 || scope.row.status == 6)">
              <el-button
                :key="scope.row.id"
                :loading="resetloading"
                type="primary"
                size="small"
                :disabled="!(scope.row.status == 2 || scope.row.status == 3)"
                @click="handleReset(scope.row)"
                >回退</el-button
              >
              <el-button
                type="primary"
                size="small"
                @click="handleSetPerson(scope.row, scope.$index)"
                >配置参与人</el-button
              >
              <el-button
                v-if="scope.row.status == 4"
                type="primary"
                size="small"
                @click="delayedExam(scope.row, scope.$index)"
                >延时</el-button
              >
              <el-button
                v-if="displayBindBtn(scope.row)"
                type="primary"
                size="small"
                @click="handleBindingDrillId(scope.row, scope.$index)"
                >绑定演练ID</el-button
              >
            </div>
          </template>
        </el-table-column>

        <!-- <el-table-column width="180" label="评委" prop="name"
          ><template slot-scope="scope">
            <span>评委:</span>
            <span class="num"> {{ scope.row.judgesNum }}人</span>
          </template>
        </el-table-column> -->
      </el-table>
    </div>

    <ExamConfig
      @close="closePop"
      :dataList="selectionRows"
      :visiable="visiable"
      @submitForm="setExamsStar"
    ></ExamConfig>
    <!-- 人员配置 -->
    <PersonConfig
      v-if="personVisiable"
      @close="closePersonPop"
      :visiable="personVisiable"
      :curRow="curRow"
      @submitForm="updateTrainees"
    ></PersonConfig>
    <!-- 延时配置 -->
    <ExamDelayed
      v-if="delayedExamVisiable"
      @close="closeDelayedExam"
      :visiable="delayedExamVisiable"
      :curRow="curRow"
      @submitForm="updateDelayedExam"
    ></ExamDelayed>

    <EnvConfig
      v-if="envVisiable"
      @close="closeEnvPop"
      :visiable="envVisiable"
      :curRow="envCurRow"
    ></EnvConfig>

    <ExamStatus
      v-if="examStatusVisiable"
      @close="closeExamStatusPop"
      :visiable="examStatusVisiable"
      :trainingId="activityInfo.id"
      :trainingInfo="activityInfo"
      :list="selectionRows"
      @endExam="updateTrainees"
    ></ExamStatus>

    <SubmitScore
      v-if="scorePopVisible"
      @close="closeScorePop"
      :visiable="scorePopVisible"
      :trainingId="activityInfo.id"
      :selectionRows="selectionRows"
    ></SubmitScore>

    <!-- 试卷预览 -->

    <el-dialog
      v-if="testPaperVisible"
      title="试卷预览"
      :fullscreen="true"
      :visible.sync="testPaperVisible"
      custom-class="test-paper-dialog"
      :show-close="true"
    >
      <template #title>
        <div class="dialog-title">
          <div>试卷预览</div>
          <div class="title-button" @click="testPaperVisible = false">
            <i class="el-icon-arrow-left" />返回
          </div>
        </div>
      </template>
      <test-paper :basicData="examPaperInfo" :showTestPaper="showTestPaper" />
    </el-dialog>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { Message } from "element-ui";
import ExamConfig from "../ExamConfig";
import PersonConfig from "../PersonConfig";
import ExamDelayed from "../ExamDelayed";
import EnvConfig from "../EnvConfig";
import ExamStatus from "../ExamStatus";
import SubmitScore from "../SubmitScore";
import TestPaper from "@/views/task/task-config/test-paper.vue";
import { innerTableFileds, innerTableFileds2 } from "./data.js";
import api from "@/api/console/index.js"; //topicsStart
import dayjs from "dayjs";
import {
  queryPracticeStatus,
  queryPracticeStatusToPft,
  bindingDrillIdApi
} from "@/api/console/operation.js";
import { mapGetters } from "vuex";
import { formatTimee } from "@/utils/index";

export default {
  name: "",
  components: {
    CardTitle,
    ExamConfig,
    PersonConfig,
    TestPaper,
    ExamStatus,
    EnvConfig,
    SubmitScore,
    ExamDelayed
  },
  props: {
    taskInfo: {
      type: Array,
      default: () => [],
    },
    activityInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },

  computed: {
    id() {
      return this.$route.query.id;
    },
    paperDisabled() {
      if (this.selectionRows.length && this.standardStatus == 2) {
        return false;
      }
      return true;
    },
    startTraingDisabled() {
      // console.log(this.standardStatus);
      if (
        (this.selectionRows.length && this.standardStatus == 3) ||
        (this.selectionRows.length &&
          this.standardStatus == 4 &&
          this.flag == 1)
      ) {
        return false;
      }
      return true;
    },
    traingStatusDisabled() {
      if (this.selectionRows.length && this.standardStatus == 4) {
        return false;
      }
      return true;
    },
    submitScoreDisabled() {
      if (
        this.selectionRows.length &&
        (this.standardStatus == 5 || this.standardStatus == 6)
      ) {
        return false;
      }
      return true;
    },

    ...mapGetters(["userOrgName", "userName", "nowRoleId", "userOrgId", ""]),
  },
  data() {
    return {
      formatTimee,
      visiable: false,
      personVisiable: false,
      delayedExamVisiable: false,
      envVisiable: false,
      resetloading: false,
      examStatusVisiable: false,
      tableFileds: innerTableFileds,
      tableFileds2: innerTableFileds2,
      selectionRows: [],
      curRow: {},
      envCurRow: {},
      examList: [],
      paperLoading: false,
      examLoading: false,
      testPaperVisible: false,
      examPaperInfo: [],
      showTestPaper: [],
      standardStatus: "",
      scorePopVisible: false,

      flag: null,
    };
  },

  watch: {},
  methods: {
    async jumpScreen() {
      const params = {
        trainingId: this.activityInfo.id,
        // userId: this.userId,
      };

      const res = await queryPracticeStatus(params);
      if (res.code == 200) {
        // this.$router.push({
        //   path: "/sxgst",
        //   query: { trainingId: this.activityInfo.id },
        // });
        window.open(`/sxgst?trainingId=${this.activityInfo.id}`, "_blank");
      } else {
        Message.warning(res.msg);
      }
    },

    async jumpToScore() {
      const trainingId = this.activityInfo.id;

      const res = await queryPracticeStatusToPft(trainingId);
      if (res.code == 200) {
        this.$router.push({
          path: "/sxfwdt/wdsx/sxpft",
          query: { trainingId: trainingId },
        });
      } else {
        Message.warning(res.msg);
      }
    },

    popScore() {
      this.scorePopVisible = true;
    },

    handleSelectionChange(val) {
      this.selectionRows = val;
      if (this.selectionRows.length >= 1 && this.selectionRows[0].status) {
        this.standardStatus = val[0].status;

        this.flag = val[0].flag;
      } else {
        this.standardStatus = "";
      }
    },

    selectableFunc(row) {
      if (!this.standardStatus) {
        return 1;
      } else {
        if (row.status == this.standardStatus) {
          return 1;
        }
        return 0;
      }
    },

    handleExam(selectedRows) {
      this.visiable = true;
    },

    handleExamStatus(selectedRows) {
      this.examStatusVisiable = true;
    },

    openEnvPop(row) {
      this.envVisiable = true;
      this.envCurRow = { ...row };
    },
    closeEnvPop() {
      this.envVisiable = false;
    },

    handleReset(row) {
      this.resetloading = true;
      const params = {
        trainingId: this.activityInfo.id,
        operator: this.userName,
        topicIds: [row.id],
      };

      api
        .resetconfig(params)
        .then((res) => {
          const { msg, code, data } = res || {};

          this.resetloading = false;
          if (code === 200) {
            Message.success(msg || "回退成功！");
            this.$emit("updataInfos", this.activityInfo.id);
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.resetloading = false;
        });
    },
    handleSetPerson(row, idx) {
      this.personVisiable = true;
      this.curRow = { ...row, topicIndex: this.numToChinese(idx) };
    },
    closePop() {
      this.visiable = false;
    },
    closePersonPop() {
      this.personVisiable = false;
    },

    closeExamStatusPop() {
      this.examStatusVisiable = false;
    },

    closeScorePop() {
      this.scorePopVisible = false;
    },

    updateTrainees(data) {
      // ?traineesList=1,3,4&trainingId=1&auditor=南宫书&topicId=1
      // traineesList（活动人员id的list）
      // trainingId（活动id）
      // auditor（当前登录账号）
      // topicId(课题id)

      const idsTring = data?.map((v) => v.userId)?.join(",");
      const params = {
        traineesList: idsTring,
        trainingId: this.activityInfo.id,
        auditor: this.userName,
        topicId: this.curRow.id,
      };
      api
        .updateTopicTrainees(params)
        .then((res) => {
          const { msg, code, data } = res || {};

          this.loading = false;
          if (code === 200) {
            Message.success(msg || "人员配置成功！");
            this.personVisiable = false;
            this.$emit("updataInfos", this.activityInfo.id);
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    // 打开延时配置窗口
    delayedExam(row, idx) {
      this.delayedExamVisiable = true;
      this.curRow = { ...row, topicIndex: this.numToChinese(idx) };
    },
    // 关闭延时配置窗口
    closeDelayedExam() {
      this.delayedExamVisiable = false;
    },
    // 修改延时信息
    updateDelayedExam(data) {
      const params = (data || []).map(v => {
        return {
          trainingTopicPracticeId: v.trainingTopicPracticeId || '',
          extendTime: v.endTime || '',
        }
      })
      api
        .updateEndTime(params)
        .then((res) => {
          const { msg, code, data } = res || {};
          this.loading = false;
          if (code === 200) {
            Message.success(msg || "延时设置成功！");
            this.delayedExamVisiable = false;
            this.$emit("updataInfos", this.activityInfo.id);
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    // 生成试卷
    generatExamPapers() {
      this.paperLoading = true;
      const topicTraineesParams = this.selectionRows?.map((v) => {
        return { topicId: v.id };
      });
      const params = {
        trainingId: this.activityInfo.id,
        createName: this.userName,
        topicTraineesParams,
      };

      api
        .generateExam(params)
        .then((res) => {
          const { msg, code, data } = res || {};

          this.paperLoading = false;
          if (code === 200) {
            Message.success(msg || "试卷生成成功！");
            this.examPaperInfo = this.activityInfo;
            this.showTestPaper = this.selectionRows?.map((v) => v.id);
            this.$emit("updataInfos", this.activityInfo.id);
            // return
            this.testPaperVisible = true;
            // api
            //   .previewExam(this.activityInfo.id)
            //   .then((res) => {
            //     this.testPaperVisible = true;
            //     this.examPaperInfo=res.data
            //   })
            //   .catch((err) => {});
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.paperLoading = false;
        });
    },

    setExamsStar(data) {
      this.examLoading = true;
      const topicTraineesParams = data?.map((v) => {
        // 开始时间（故障注入类课题传入当前时间，否则传入选择的时间）
        // const trainingStartTime =
        //   v.isInjectionFault == 2
        //     ? v.time
        //     : dayjs().format("YYYY-MM-DD HH:mm:ss");
        const trainingStartTime = v.time
        return { trainingStartTime, topicId: v.id };
      });
      const params = {
        trainingId: this.activityInfo.id,
        createName: this.userName,
        topicTraineesParams,
      };

      api
        .topicsStart(params)
        .then((res) => {
          this.examLoading = false;
          const { msg, code, data } = res || {};
          if (code === 200) {
            Message.success(msg || "考试时间设置成功！");
            this.$emit("updataInfos", this.activityInfo.id);
            this.visiable = false;
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.examLoading = false;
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
    handleBindingDrillId(row, index) {
      console.log(row, index)
      const params = {
        topicId: row.id || '', // 课题id
        drillId: '', // 演练id
      }
      this.$prompt('演练ID', '绑定确认', { confirmButtonText: '确定', cancelButtonText: '取消' }).then(({ value }) => {
        console.log(value, 'mmmmm')
        params.drillId = value
        bindingDrillIdApi(params).then(res => {
          console.log(res, 'yyyyy')
        })
      })
    },
    displayBindBtn(row) {
      return row.topicTypeId && row.topicTypeId == 1
    }
  },
  mounted() {},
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
  .spilt-btn-line {
    position: relative;
    top: 8px;
    width: 4px;
    height: 26px;
    display: inline-block;
    background-color: #09b28e;
    margin: 0 8px;
  }
}

.activitycon {
  padding: 20px 0;
  display: flex;
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  padding-bottom: 48px;

  .innertable {
    width: calc(100% - 112px);
    margin-left: 112px;
  }

  .el-button {
    height: 28px;
  }
  .innercell {
    width: 100% !important;
    display: flex;

    .left {
      display: flex;
      width: 60%;
      div {
        margin-left: 12px;
      }
    }
    .right {
      width: 35%;
    }
  }

  .num {
    font-weight: 400;
    color: rgba(9, 178, 142, 0.9);
  }
}
.dialog-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .title-button {
    color: #09b28e;
    font-size: 18px;
    cursor: pointer;
  }
}
</style>
