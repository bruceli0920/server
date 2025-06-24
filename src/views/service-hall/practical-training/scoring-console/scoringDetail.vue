<template>
  <div class="scoring-detail" v-loading="loading">
    <div class="header">
      <div class="title">
        <div class="title-label">评分详情</div>
        <!-- 评委操作按钮 -->
        <div class="title-buttons">
          <template v-if="isJudges">
            <el-button size="mini" type="primary" @click="saveInfo">保存</el-button>
            <!-- <el-button size="mini" type="primary" @click="submit">完成评分</el-button> -->
            <el-button size="mini" :type="submitType" @click="submit" :disabled="isforbid">完成评分</el-button>
          </template>  
          <div class="back-button" @click="handleBack">
            <i class="el-icon-arrow-left" />返回
          </div>
        </div>
      </div>
      <div class="base-info">
        <el-row>
          <el-col :span="24" class="col-item">
            <span class="row-label">活动名称：</span>
            <span class="row-value">{{ activityInfo.trainingName }}</span>
          </el-col>
          <el-col :span="6" class="col-item">
            <span class="row-label">实验类型：</span>
            <span class="row-value">{{ activityInfo.categoryName }}</span>
          </el-col>
          <el-col :span="6" class="col-item">
            <span class="row-label">云平台：</span>
            <span class="row-value">{{ activityInfo.platformName }}</span>
          </el-col>
          <el-col :span="6" class="col-item">
            <span class="row-label">建议用时：</span>
            <span class="row-value">{{ activityInfo.totalTime }}分钟</span>
          </el-col>
          <el-col :span="6" class="col-item">
            <span class="row-label">实际用时：</span>
            <span class="row-value" style="color: red">{{ activityInfo.actualTime }}分钟</span>
          </el-col>
          <el-col :span="24" class="col-item">
            <span class="row-label">活动介绍：</span>
            <span class="row-value">{{ activityInfo.describes }}</span>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 评委操作内容 -->
    <template v-if="isJudges">
      <div class="question-tab">答题详情</div>
      <div class="main">
        <div class="main-left">
          <div
              v-for="(item, index) in tableData"
              :key="index"
              :name="item.id"
              class="scene-list"
          >
            <div class="scene-title">
              <span class="cube"></span>
              {{ converNumber(index + 1) == "十十" ? converNumber(index + 1).substring(1, 0): converNumber(index + 1)}}、{{ item.sceneName }} ({{ getTotalScore(item) }}分)
            </div>
            <div class="scene-desc">
              【场景介绍】：{{ item.introdution }}
            </div>
            <div
              v-for="(el, i) in item.questionsScoringVos"
              :key="i"
              class="question-list"
              :class="{'is-actived': currentQuestionId && currentQuestionId === el.questionsId}"
              @click="handleClickQuestion(el, i)"
            >
              <el-radio v-model="currentQuestionId" fill="#00bfbf" text-color="#00bfbf" :label="el.questionsId">题目{{ i + 1}}</el-radio>
              <div class="question-score" :class="{'has-score': !!el.studentScore || el.studentScore == 0}">
                分数：{{ showScore(el)}}
              </div>
            </div>
          </div>
        </div>
        <div v-if="currentQuestion" class="content">
          <div class="question-name">
            <div class="full-screen" @click="handleClickFullScreen">
              <i class="el-icon-full-screen"></i>
            </div>
            {{ `${currentQuestion.orderNum || 1}、${currentQuestion.title}(${currentQuestion.score}分)` }}
          </div>
          <div class="question-btn">
            <div v-if="true" class="answer-btn">
              <el-button plain @click="handleClickAnswer">
                    参考答案
                  </el-button>
              </div>
            <div v-if="currentQuestion.judgmentCriteria" class="tip-btn">
                <el-popover
                  placement="top-start"
                  width="200"
                  trigger="hover"
                  :content="currentQuestion.judgmentCriteria"
                  size="small"
                >
                  <el-button slot="reference" plain>
                    评分标准<i class="el-icon-info"></i>
                  </el-button>
                </el-popover>
            </div>
            <div class="score-btn">
              <span class="score-btn-label">评分：</span>
              <el-input
                placeholder="请输入分值"
                v-model="currentQuestion.studentScore"
                @input="handleInput(currentQuestion)"
              ></el-input>
            </div>
            <div class="score-btn">
              <span class="score-btn-label">评分理由：</span>
              <el-input
                placeholder="请输入评分理由"
                v-model="currentQuestion.reason"
              ></el-input>
            </div>
          </div>
          <div class="answer-content">
            <editor-vue ref="editorVue" class="text" v-model="currentQuestion.studentAnswerStr" :readonly="true"/>
          </div>
        </div>
        <div v-else class="content empty-content">暂无数据</div>
      </div>
    </template>
    <!-- 管理员查看评分详情 -->
    <template v-else>
      <div class="table-info">
        <el-table
          :data="tableDataList"
          border
          :span-method="ObjectSpanMethod"
          height="calc(100% - 2px)"
        >
          <el-table-column
            type="index"
            label="序号"
            width="100"
          ></el-table-column>
          <el-table-column label="场景名称" min-width="240">
            <template slot-scope="scope">{{ scope.row.sceneName || "--" }}</template>
          </el-table-column>
          <el-table-column label="题目名称" min-width="360">
            <template slot-scope="scope">{{ scope.row.title || "--" }}</template>
          </el-table-column>
          <el-table-column v-for="scoreItem in judgeScoresColumn" :key="scoreItem.prop" :label="scoreItem.label" :width="180">
            <template slot-scope="scope">
              <span :class="{ 'score-color': true, 'score-color1': scope.row[scoreItem.prop] == -1, 'score-color2': scope.row[scoreItem.prop] == '--', }">
                {{ scope.row[scoreItem.prop] == -1 ? '不参与评分' : scope.row[scoreItem.prop] }}
              </span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>
    <ScoringFullScreen
      v-if="visibleFullScreen"
      v-model="visibleFullScreen"
      :data="currentQuestion"
      contentValue="studentAnswerStr"
    />
    <ReferenceAnswer
      v-if="visibleAnswer"
      :data="currentQuestion"
      @on-close="handleVisibleAnswer"
      answerField="answerStr"
    />
  </div>
</template>

<script>
import { Message } from "element-ui";
import EditorVue from '@/views/operation/list/editor.vue'
import ScoringFullScreen from './components/scoring-full-screen'
import ReferenceAnswer from '@/views/components/reference-answer'
import api from "@/api/score/index.js";
import { mapGetters } from "vuex";
import VueDragResize from 'vue-drag-resize'

export default {
  name: "",
  components: { EditorVue, ScoringFullScreen, ReferenceAnswer, VueDragResize },
  props: {
    data: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      loading: false,
      activityInfo: {},
      tableData: [],
      dialogVisible: false,
      currentQuestionId: '', // 当前选中的题目id
      currentQuestion: null, // 当前选中的题目
      visibleFullScreen: false,
      visibleAnswer: false,
      rowArray: [],
      pos: 0,
      allJudges: [] // 当前试卷的所有评委
    };
  },
  mounted() {
    this.initData();
  },
  computed: {
    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
    ]),
    id() {
      return this.$route.query.id || this.data.trainingTopicPracticeId || '';
    },
    // 是否禁止评分
    isforbid() {
      let total = 0
      let hasScoreCount = 0
      this.tableData.forEach(s => {
        s.questionsScoringVos.forEach(q => {
          total++
          if (q.studentScore || q.studentScore == 0) {
            hasScoreCount++
          }
        })
      })
      if (total == 0 && hasScoreCount == 0) return true
      return !(total === hasScoreCount)
    },
    submitType() {
      return this.isforbid ? 'info' : 'primary'
    },
    // 是否评委
    isJudges() {
      // 13-平台管理员 14-实训管理员 15-评委
      return Number(this.nowRoleId) === 15
    },
    tableDataList() {
      const rowList = []
      this.tableData.forEach(sceneItem => {
        (sceneItem.questionsScoringVos || []).forEach(q => {
          console.log(sceneItem, q)
          const row = {
            sceneId: sceneItem.sceneId,
            sceneName: sceneItem.sceneName,
            ...q,
          }
          row.judgeScores = this.allJudges.map(s => {
            const selectScore = row.judgeScoreVoList?.find(v => v.judgeId === s.judgeId)
            return {...s, questionsId: selectScore?.questionsId || '', score: selectScore?.score, isCurrentJudes: !!selectScore }
          })
          row?.judgeScores?.forEach((s, sIndex) => {
            const prop = `studentScore${s.judgeId}`
            if (s.isCurrentJudes) {
              // 如果是当前题目的评委
              row[prop] = s.score || s.score == 0 ? s.score : '--'
            } else {
              // 不是当前题目的评委，设置 -1分
              row[prop] = '-1'
            }
          });
          rowList.push(row)
        })
      })
      this.getRowArray(rowList)
      return rowList
    },
    judgeScoresColumn() {
      return (this.tableDataList?.[0]?.judgeScores || []).map((v, sIndex) => {
        const label = `评委(${v.judgeName || '--'})`
        const prop = `studentScore${v.judgeId}`
        return { label, prop, with: 220 }
      })
    },
  },
  methods: {
    initData() {
      this.fetchActivityInfoById();
    },
    fetchActivityInfoById() {
      this.loading = true;
      this.loading = false;
      this.allJudges = [];
      if (this.id) {
        const params = {
          trainingTopicPracticeId: this.id,
          roleId: this.nowRoleId,
          userId: this.userId,
        };
        api
          .traineesscore(params)
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.activityInfo = data;
              this.tableData = data.topicSceneScoringVos;
              this.tableData.forEach((el, topicIndex) => {
                el.questionsScoringVos.forEach((e, questInIndex) => {
                  const currentJudesInfo = e?.judgeScoreVoList?.find(j => j.judgeId == this.userId)
                  this.$set(e, "isShow", false);
                  this.$set(e, "studentScore", currentJudesInfo?.score);
                  this.$set(e, "reason", currentJudesInfo?.reason);
                  if(topicIndex == 0 && questInIndex == 0) {
                    e.orderNum = questInIndex + 1
                    this.currentQuestion = e
                    this.currentQuestionId = e.questionsId
                  }
                  // 获取全量评委
                  e.judgeScoreVoList?.forEach(j => {
                    const selectJudes = this.allJudges.find(v => v.judgeId === j.judgeId)
                    if (!selectJudes) {
                      this.allJudges.push({
                        judgeId: j.judgeId,
                        judgeName: j.judgeName
                      })
                    }
                  })
                });
              });
            } else {
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },
    handleBack() {
      if (this.$route.query.id) {
        this.$router.go(-1)
      } else {
        this.$emit('on-close')
      }
      // this.$router.push({
      //   path: "/sxfwdt/wdsx/sxpft",
      //   query: { trainingId: this.activityInfo.trainingId },
      // });
    },
    converNumber(num) {
      const units = ["", "十", "百", "千"];
      const numbers = [
        "零",
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "七",
        "八",
        "九",
      ];
      let str = "";
      num = num.toString();
      for (let i = 0; i < num.length; i++) {
        str += numbers[num[i]] + units[num.length - i - 1];
      }
      return str.replace(/零+/g, "十").replace(/^一十/, "十");
    },
    showScore(el) {
      if (el.studentScore || el.studentScore == 0) return `${el.studentScore}分`
      return '未评分'
    },
    handleClickQuestion(question, i) {
      question.orderNum = i + 1
      this.currentQuestionId = question.questionsId
      this.currentQuestion = question
    },
    handleInput(el) {
      el.studentScore = this.validateScore(el.studentScore, el.score);
    },
    validateScore(val, maxScore) {
      let valueStr = String(val);
      let validValue = valueStr.replace(/[^\d.-]/g, "");
      if (validValue.includes("-")) {
        return null;
      }
      const decimalCount = (validValue.match(/\./g) || []).length;
      if (decimalCount > 1) {
        validValue = validValue.slice(0, -1);
      }
      let num = parseFloat(validValue);
      if (isNaN(num) || num < 0 || num > maxScore) {
        return null;
      } else {
        return num.toString();
      }

      // const regex = /^(100(\.0{1,2})?|(\d{1,2})(\.\d{1,2})?)$/;
      // if (!regex.test(val)) {
      //   if (val === "" || val === null) {
      //     val = "";
      //   } else {
      //     val = val.slice(0, -1);
      //     if (!regex.test(val)) {
      //       val = val.slice(0, -1);
      //     }
      //   }
      // }
    },
    handleClickFullScreen() {
      this.visibleFullScreen = true
    },
    handleClickAnswer() {
      this.visibleAnswer = !this.visibleAnswer
    },
    handleVisibleAnswer() {
      this.visibleAnswer = false
    },
    async submit() {
      let count = 0 ;
      let total = 0 ;
      this.tableData.forEach((ele) => {
        (ele?.questionsScoringVos || []).forEach((v) => {
          total++
          if (v.studentScore || v.studentScore == 0) {
            count++
          }
        });
      });
      if (count !== total || count == 0) {
        this.dialogVisible = true;
        return;
      }
      this.confirmSubmit();
    },

    async confirmSubmit() {
      const questionInfo = {
        trainingId: this.activityInfo.trainingId, //活动id
        examId: this.activityInfo.examId, //试卷id
        traineesId: this.activityInfo.traineesId, //实训人员id
        ratingPersonId: Number(this.userId), //评分人id
        ratingPersonName: this.userName, //评分人名称
        roleId: Number(this.nowRoleId), //当前用户角色id
        scoringQuestionsParams: [],
      };

      questionInfo.scoringQuestionsParams = [];
      this.tableData.forEach((ele) => {
        ele.questionsScoringVos?.forEach((v) => {
          questionInfo.scoringQuestionsParams.push({
            questionsId: v.questionsId,
            score: Number(v.studentScore),
            reason:v.reason
          });
        });
      });
      const { code, msg } = await api.scoringsubmit(questionInfo);
      if (code === 200) {
        Message.success(msg);
        this.$router.push({
          path: "/sxfwdt/wdsx/sxpft",
          query: {
            trainingId: this.activityInfo.trainingId,
            topicIds: this.activityInfo.topicIds.length>=1?this.activityInfo.topicIds.join(","):this.activityInfo.topicIds?.[0],
          },
        });
      } else {
        Message.warning(msg);
      }
    },
    async saveInfo() {
      const questionInfo = {
        trainingId: this.activityInfo.trainingId, //活动id
        examId: this.activityInfo.examId, //试卷id
        traineesId: this.activityInfo.traineesId, //实训人员id
        ratingPersonId: Number(this.userId), //评分人id
        ratingPersonName: this.userName, //评分人名称
        roleId: Number(this.nowRoleId), //当前用户角色id
        scoringQuestionsParams: [],
      };
      questionInfo.scoringQuestionsParams = [];
      this.tableData.forEach((ele) => {
        ele.questionsScoringVos?.forEach((v) => {
          if (v.studentScore || v.studentScore == 0) {
            questionInfo.scoringQuestionsParams.push({
              questionsId: v.questionsId,
              score: Number(v.studentScore),
              reason:v.reason
            });
          }
        });
      });
      const { code, msg } = await api.scoringsave(questionInfo);
      if (code === 200) {
        Message.success(msg);
      } else {
        Message.warning(msg);
      }
    },
    getRowArray(data) {
      this.rowArray = [];
      for (let i = 0; i < data.length; i++) {
        if (i == 0) {
          this.rowArray.push(1);
          this.pos = 0;
        } else {
          if (data[i].sceneId === data[i - 1].sceneId && data[i].sceneId) {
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
     if (columnIndex == 1) {
        const _row = this.rowArray[rowIndex];
        const _col = _row ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col,
        };
      }
    },
    getTotalScore(sceneItem) {
      if (sceneItem.questionsScoringVos) {
        return sceneItem.questionsScoringVos?.reduce((totalScore, questionScoring) => totalScore + questionScoring.score , 0) || 0
      }
      return 0
    },
  },
};
</script>
<style lang="scss" scoped>
.scoring-detail {
  height: 100%;
  padding: 16px;
  background: #fff;
  overflow-y: hidden;
  display: flex;
  flex-direction: column;
  .header {}
  .title {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    .title-label {
      margin-left: 16px;
    }
    .title-buttons {
      display: flex;
      align-items: center;
      ::v-deep .el-button--mini {
        height: 30px;
      }
    }
    .back-button {
      color: #09b28e;
      margin-left: 24px;
      cursor: pointer;
    }
    &::before {
      content: " ";
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 8px;
      height: 22px;
      background-color: #09b28e;
    }
  }
  .base-info {
    border: 1px solid #09b28e;
    padding: 16px 16px 0;
    .col-item {
      margin-bottom: 10px;
      display: flex;
    }
    .row-label {
      line-height: 24px;
      white-space: nowrap;
    }
    .row-value {
      line-height: 24px;
    }
  }
  .question-tab {
    height: 32px;
    width: 155px;
    background-color: #09b28e;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    line-height: 32px;
    margin-top: 16px;
  }
  .main {
    flex: 1;
    padding: 0 16px;
    overflow: auto;
    border: 1px solid #09b28e;
    display: flex;
    justify-content: space-between;
    .main-left {
      height: 100%;
      overflow: auto;
      width: 350px;
      margin-right: 24px;
      border-right: 1px solid #09b28e;
      padding: 16px 16px 16px 0;
      .scene-list {
        .cube {
          display: inline-block;
          margin-right: 8px;
          width: 12px;
          height: 12px;
          background-color: #09b28e;
        }
        .scene-title {
          margin-bottom: 10px;
          font-weight: 600;
        }
        .scene-desc {
          margin-left: 16px;
          margin-bottom: 10px;
          white-space: break-spaces;
        }
      }
      .question-list {
        height: 30px;
        background-color: #f2f2f2b9;
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 16px;
        cursor: pointer;
        &.is-actived {
          background-color: #eefbfb;
        }
        .question-score {
          color: #d9001b;
          &.has-score {
            color: #00bfbf;
          }
        }
      }
    }
    .content {
      width: calc(100% - 372px);
      display: flex;
      flex-direction: column;
      padding: 16px 0;
      .question-name {
        line-height: 20px;
        font-size: 14px;
        margin-bottom: 16px;
        padding-right: 28px;
        position: relative;
        .full-screen {
          position: absolute;
          right: 0;
          top: 0;
          font-size: 20px;
          cursor: pointer;
        }
      }
      .question-btn {
        display: flex;
        margin-bottom: 16px;
        .answer-btn {
           margin-left: 16px;
        }
        .tip-btn {
          margin-left: 16px;
        }
        .score-btn {
          display: flex;
          align-items: center;
          margin-left: 16px;
        }
        .score-btn-label {
          white-space: nowrap;
        }
      }
      .answer-content {
        flex: 1;
        overflow: auto;
      }
    }
    .empty-content {
      display: flex;
      justify-content: center;
      align-items: center;
      color: #999999;
    }
  }
  .table-info {
    flex: 1;
    overflow: hidden;
    margin-top: 16px;
    .score-color {
      color: #09b28e;
    }
    .score-color1 {
      color: #FF0000;
    }
    .score-color2 {
      color: #606266;
    }
    ::v-deep .el-table td.el-table__cell,
    .el-table th.el-table__cell.is-leaf {
      border-bottom: 1px solid #ebeef5;
    }
  }
}
</style>
