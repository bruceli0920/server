<template>
  <div class="activities-management" v-loading="loading">
    <div class="header">
      <div class="title">评分详情</div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <div class="basicInfo">
      <div class="row"><span>活动名称：</span>{{ activityInfo.trainingName }}</div>
      <div class="row"><span>实验名称：</span>{{ activityInfo.categoryName }}</div>

      <div class="row"><span>云平台:</span>{{ activityInfo.platformName }}</div>
      <div class="row second">
        <!-- <div><span>云平台:</span>{{ activityInfo.platformName }}</div> -->
        <div class="left">
          <span>建议用时:</span>{{ activityInfo.totalTime }}分钟
        </div>
        <div class="left">
          <span>实际用时:</span
          ><span class="red" style="color: red"
            >{{ activityInfo.actualTime }}分钟</span
          >
        </div>
      </div>
      <div class="third">
        <span>任务介绍：</span>
        <div class="text">{{ activityInfo.describes }}</div>
      </div>
    </div>

    <div class="title-second">实操报告</div>

    <div class="scbg">
      <!-- <div class="title-second">实操报告</div> -->
      <div class="content">
        <el-collapse accordion>
          <el-collapse-item
            v-for="(item, index) in tableData"
            :key="index"
            :name="item.id"
          >
            <template slot="title">
              <div class="title-header">
                <div>
                  <span class="cube"></span>
                  {{
                    converNumber(index + 1) == "十十"
                      ? converNumber(index + 1).substring(1, 0)
                      : converNumber(index + 1)
                  }}、{{ item.sceneName }} ({{ item.sceneTotalScore }}分)
                </div>
              </div>
            </template>
            <div class="scene">【场景介绍】：{{ item.introdution }}</div>
            <div
              class="task-list"
              v-for="(el, i) in item.questionsScoringVos"
              :key="i"
            >
              <div class="title">
                <div class="elScore">
                  {{ i + 1 }}、{{ el.title }} ({{ el.score }}分)
                </div>
                <div class="buttons">
                  <div v-if="el.judgmentCriteria">
                    <el-popover
                      placement="top-start"
                      width="200"
                      trigger="hover"
                      :content="el.judgmentCriteria"
                      size="small"
                    >
                      <el-button slot="reference" class="tipbtn">
                        评分标准<i class="el-icon-info"></i>
                      </el-button>
                    </el-popover>
                  </div>
                  <div class="score">
                    评分：<el-input
                      placeholder="请输入分值"
                      v-model="el.studentScore"
                      @input="handleInput(el)"
                    ></el-input>
                  </div>

                  <!-- <el-input
                    v-model="el.studentScore"
                    v-if="el.studentScore || el.isShow || el.studentScore == ''"
                    @input="handleInput(el)"
                  ></el-input>
                  <el-button
                    size="mini"
                    type="primary"
                    v-else
                    @click="handleScore(el)"
                    >打分</el-button
                  > -->
                </div>
              </div>
              <div class="result">
                <div class="result-label">答案：</div>
                <!-- <div class="text" v-html="el.studentAnswer"></div> -->
                <editor-vue ref="editorVue" class="text" v-model="el.studentAnswer" :readonly="true"/>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
    <div class="btn">
      <el-button type="primary" @click="submit">完成评分</el-button>
    </div>
    <el-dialog
      :visible.sync="dialogVisible"
      title="提示"
      width="30%"
      :before-close="handleClose"
    >
      <div class="title">是否确认提交题目评分?</div>
      <div class="tip">[提示] 您还有未完成的答题评分</div>
      <span slot="footer" class="dialog-footer">
        <!-- <el-button @click="dialogVisible = false">取 消</el-button> -->
        <el-button type="primary" @click="confirmSubmit">确认提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { Message } from "element-ui";
import EditorVue from '@/views/operation/list/editor.vue'
import api from "@/api/score/index.js";
import { mapGetters } from "vuex";

export default {
  name: "",
  components: { EditorVue },
  data() {
    return {
      loading: false,
      activityInfo: {},
      tableData: [],
      dialogVisible: false,
    };
  },
  mounted() {
    this.initData();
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
  methods: {
    initData() {
      this.fetchActivityInfoById();
    },
    handleClose() {
      this.dialogVisible = false;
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
    handleScore(el) {
      el.isShow = !el.isShow;
    },
    handleInput(el) {
      el.studentScore = this.validateScore(el.studentScore);
    },
    validateScore(val) {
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
      if (isNaN(num) || num < 0 || num > 100) {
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
    fetchActivityInfoById() {
      this.loading = true;
      this.loading = false;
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
              this.tableData.forEach((el) => {
                el.questionsScoringVos.forEach((e) => {
                  this.$set(e, "isShow", false);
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
      this.$router.push({
        path: "/sxfwdt/wdsx/sxpft",
        query: { trainingId: this.activityInfo.trainingId },
      });
    },
    async submit() {
      let flag;
      this.tableData.forEach((ele) => {
        ele?.questionsScoringVos?.forEach((v) => {
          if (!v.studentScore) {
            flag = true;
          }
        });
      });
      if (flag) {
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
          });
        });
      });
      const { code, msg } = await api.scoringsubmit(questionInfo);
      if (code == 200) {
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
  },
};
</script>
<style lang="scss" scoped>
.activities-management {
  height: 100%;
  margin: 0 20px;
  padding: 24px;
  background: #fff;
  overflow-y: auto;
  ::v-deep .basicInfo {
    padding-left: 16px;
  }

  .title {
    font-size: 16px;
    font-weight: 600px;
  }

  .tip {
    margin-top: 20px;
    color: red;
  }
  .header {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    margin-bottom: 24px;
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
    .title {
      margin-left: 20px;
      font-size: 16px;
    }
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }
  .btns,
  .auditbtns {
    text-align: right;
  }

  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    padding-top: 20px;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
  .basicInfo {
    padding: 30px 30px;
    border: 1px solid #09b28e;
    span {
      display: inline-block;
      width: 80px;
      font-weight: 600;
      margin-right: 24px;
    }
    .row {
      margin-bottom: 30px;
    }
    .second,
    .third {
      display: flex;
    }
    .second {
      .left {
        width: 260px;
        .red {
          font-weight: 400;
        }
      }
    }
    .third {
      align-items: center;
      span {
        width: 80px;
      }
      .text {
        flex: 1;
        max-height: 100px;
        line-height: 35px;
        overflow-y: scroll;
      }
    }
  }

  .title-second {
    line-height: 30px;
    margin-top: 20px;
    width: 120px;
    text-align: center;
    // margin: 10px 0px;
    font-size: 18px;
    font-size: 16px;
    background-color: #09b28e;
    color: #fff;
    font-weight: 600;
  }
  .scbg {
    padding: 20px 20px;
    // margin-top: 10px;
    border: 1px solid #09b28e;

    .content {
      .scene,
      .task-list {
        padding-left: 30px;
        // padding-right: 200px;
      }

      .scene {
        margin-bottom: 8px;
      }
      .task-list {
        .title {
          position: relative;
          display: flex;
          justify-content: space-between;
          margin: 10px 0px;
          .elScore {
            flex: 1;
            padding-right: 230px;
          }
          .buttons {
            right: 0px;
            top: 0px;
            position: absolute;
            width: 200px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            div {
              margin-right: 10px;
            }
            i {
              margin-left: 2px;
            }
            ::v-deep .el-input {
              .el-input__inner {
                height: 28px;
                line-height: 28px;
              }
              width: 100px;
            }
          }
        }
        .result {
          display: flex;
          padding: 24px 2px;
          padding-right: 228px;
          .result-label {
            white-space: nowrap;
          }
          .text {
            margin-left: 20px;
            ::v-deep p {
              margin: 0px !important;
            }
          }
        }
      }
    }
  }
  .btn {
    text-align: center;
    margin: 10px 0px;
  }

  .tipbtn {
    height: 28px;
    color: #09b28e;
    border: 1px solid #09b28e;
    width: 138px;
  }
  .score {
    margin-top: 20px;
    color: #09b28e;
  }
  ::v-deep .el-collapse-item__wrap {
    padding-left: 0px;
  }

  ::v-deep .el-collapse {
    border-top: none;
  }

  ::v-deep .el-collapse-item:last-child {
    .el-collapse-item__header {
      // border-bottom: none;
    }
  }
  ::v-deep .el-collapse-item__content {
    padding-bottom: 0px;
  }
  .title-header {
    width: 100%;
    // display: flex;
    // justify-content: space-between;
    // padding-right: 15px;
  }

  .cube {
    display: inline-block;
    margin-right: 8px;
    width: 12px;
    height: 12px;
    background-color: #09b28e;
  }
}
</style>
