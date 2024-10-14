<template>
  <div class="rootCon">
    <div class="activities-management">
      <!-- v-loading="loading" -->
      <div class="header">
        <div class="title">
          <div class="titletext">实训任务记录</div>
        </div>

        <div class="title-button" @click="handleBack">
          <i class="el-icon-arrow-left" />返回
        </div>
      </div>
      <div class="infos">
        <div class="basicWrapper"><BasicInfo :infos="info"></BasicInfo></div>

        <ResourceInfo v-if="isHideRecource" :infos="info"></ResourceInfo>
      </div>

      <ExamQuestions v-if="!loading" ref="examQuestion" :infos="info"></ExamQuestions>

      <!--   @toggleScene="toggleTheScene" @onQuestionSave="handleQuestionSave" -->
    </div>
  </div>
</template>

<script>
import CardTitle from "./components/CardTitle.vue";
import BasicInfo from "./components/BasicInfo/index.vue";
import ResourceInfo from "./components/ResourceInfo/index.vue";
import ExamQuestions from "./components/examQuestions/index.vue";
import { Message } from "element-ui";
import { mapGetters } from "vuex";
import { queryTrainingReviewDetail } from "@/api/console/lookback.js";

export default {
  name: "",
  components: { CardTitle, BasicInfo, ExamQuestions, ResourceInfo },
  data() {
    return {
      loading: false,
      submitLoading: false,
      info: {}, //页面信息
      ruleForm: { reason: "" },
      bgcolor: "#4fc1b0",
      savedisabled: true,
      answerInfos: [],
    };
  },
  computed: {
    trainingId() {
      return this.$route.query.trainingId;
    },

    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
      "roleGrade",
    ]),

    isHideRecource() {
      if ([1, 2, "1", "2"].includes(this.roleGrade)) {
        return true;
      }
      return false;
    },
  },

  watch: {},

  methods: {
    fetchTrainingReviewDetail() {
      this.loading = true;

      const { trainingId, topicId, userId } = this.$route.query;

      // const { trainingId = 54, topicId = 73, userId = 126 } = {};

      if (topicId) {
        queryTrainingReviewDetail({
          topicId,
          userId,
          trainingId,
        })
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.info = data;
              
              // this.info.topicResourceVoList = [
              //   {
              //     category: 1,
              //     categoryName: "运营侧",
              //     resoursVo: {
              //       type: 1,
              //       typeName: "阿里",
              //       address: "reerhttps://sgcc.ascm",
              //     },
              //     accounName: "bastion002",
              //     accounPassword: "pw002",
              //     address: "ssshttps://sgcc.ascm",
              //     type: 1,
              //     typeName: "阿里",
              //   },
              //   {
              //     category: 2,
              //     categoryName: "运营侧2",
              //     resoursVo: {
              //       type: 1,
              //       typeName: "阿里",
              //       address: "https://sgcc.ascm",
              //     },
              //     accounName: "bastion002",
              //     accounPassword: "pw002",
              //     address: "444https://sgcc.ascm",
              //     type: 1,
              //     typeName: "阿里",
              //   },
              //   {
              //     category: 3,
              //     categoryName: "运营侧2",
              //     resoursVo: {
              //       type: 1,
              //       typeName: "阿里",
              //       address: "hhhhhttps://sgcc.ascm",
              //     },
              //     accounName: "bastion002",
              //     accounPassword: "pw002",
              //     address: "ttttthttps://sgcc.ascm",
              //     type: 1,
              //     typeName: "阿里",
              //   },
              // ];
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
      // this.$router.push("/sxfwdt/wdsx/sxczt");
      this.$router.go(-1);
      // this.$router.push(`/nomenubackend/sxrwxq?trainingId=${this.trainingId}`)
    },

    //切换场景保存
    toggleTheScene(answers) {
      // console.log(answers, "answers");
      const answersLIst = answers?.map((ele) => {
        return {
          questionId: ele.questionsId,
          answer: ele.answer,
        };
      });
      // console.log(answersLIst, "answersLIst");
      // this.onSave("", answersLIst);
    },
    //单个问题保存
    // handleQuestionSave(answer) {
    //   this.onSave("", answer);
    // },
  },
  async created() {},
  mounted() {
    this.fetchTrainingReviewDetail();
  },
  beforeDestroy() {},
};
</script>
<style lang="scss" scoped>
.rootCon {
  height: 100%;
  overflow-y: auto;
}
.activities-management {
  margin: 0 20px;
  padding: 24px;
  background: #fff;

  ::v-deep .basicInfo {
    padding-left: 16px;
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
      width: 10px;
      height: 22px;
      background-color: #09b28e;
    }
    .title {
      margin-left: 20px;
      font-size: 18px;
      display: flex;
      align-items: center;
      width: 90%;
      .titletext {
        margin-right: 28px;
      }
      .optbtns {
        display: flex;
        // width: 50%;
        flex: 1;
        text-align: right;
        justify-content: space-between;
        .left {
          display: flex;
          .times {
            display: flex;
            padding: 8px 28px;
            align-items: center;
            .timeItem {
              margin-right: 20px;
              font-weight: 600;
            }
          }
        }
      }
    }
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }

  .infos {
    display: flex;
    justify-content: space-between;
    width: 100%;
    .basicWrapper {
      // width: 48%;
      flex: 1;
      margin-right: 20px;
    }
  }

  .leftWrapper {
    padding-top: 36px;
    padding-left: 16px;
    width: 48%;
    .container {
      padding: 12px 20px;
      min-height: 20px;
      width: 100%;
      border: 1px solid #4fc1b0;
    }
  }
}
.pop {
  width: 100vw;
  height: 100vh;
  background: #fff;
  padding: 20px;
  .countDown {
    margin-top: 30vh;
    text-align: center;
    font-size: 28px;
  }
  .title-button {
    text-align: right;
    color: #09b28e;
    font-size: 18px;
    cursor: pointer;
  }
}
</style>
