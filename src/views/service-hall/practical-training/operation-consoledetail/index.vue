<template>
  <div class="rootCon" ref="rootCon">
    <div class="pop" v-if="popPgeShow" v-loading="loading">
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
      <div class="itemCon">
        <span class="cuber"></span>
        <span class="label">实验课题名称:</span>
        <span class="text">{{ topicTitle }}</span>
      </div>
      <div class="countDown" v-if="examEnd">考试已结束</div>
      <div v-else class="countDown">距离考试开始时间 {{ beforerestTime }}</div>
    </div>

    <div class="pop" v-else-if="!popPgeShow && startBtnShow">
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>

      <div class="itemCon">
        <span class="cuber"></span>
        <span class="label">实验课题名称:</span>
        <span class="text">{{ topicTitle }}</span>
      </div>
      <div class="startBtn">
        <el-button
          class="start_btn"
          :class="{ btn_loading: startLoading }"
          v-if="startBtnShow"
          :loading="startLoading"
          @click="startExam"
          type="primary"
          >开始答题</el-button
        >
      </div>
    </div>
    <div v-else class="activities-management" v-loading="loading">
      <div class="header">
        <div class="title">
          <div class="titletext">实训服务大厅-实训操作台</div>
          <div class="optbtns">
            <div class="left">
              <div class="times">
                <div class="timeItem" v-if="!startBtnShow">
                  <span>已用时长</span> ：{{ pastTime }}
                </div>
                <div class="timeItem" v-if="!popPgeShow">
                  <span></span>
                  剩余时长：{{ restTime }}
                </div>
              </div>
            </div>

            <div>
              <!-- 同自动保存逻辑 -->
              <el-button
                type="primary"
                @click="handleOnSave"
                :loading="saveloading"
                :disabled="savedisabled"
                >保存试卷</el-button
              >

              <el-button
                type="primary"
                @click="onSubmit"
                :disabled="savedisabled"
                :loading="submitLoading"
                >提交</el-button
              >
            </div>
          </div>
        </div>

        <div class="title-button" @click="handleBack">
          <i class="el-icon-arrow-left" />返回
        </div>
      </div>
      <div class="infos">
        <BasicInfo :infos="info"></BasicInfo>
        <ResourceInfo :infos="info"></ResourceInfo>
      </div>
      <!-- 故障注入操作台 -->
      <!-- <FaultQuestions v-if="isInjectionFault" :infos="info"> </FaultQuestions> -->
      <!-- 非故障注入操作台 -->
      <ExamQuestions
        v-loading="saveloading"
        :key="refreshKey"
        ref="examQuestion"
        :disabledExam="disabledExam"
        :infos="info"
        @toggleScene="toggleTheScene"
        @onQuestionSave="handleQuestionSave"
      ></ExamQuestions>
    </div>
  </div>
</template>

<script>
import CardTitle from "./components/CardTitle.vue";
import BasicInfo from "./components/BasicInfo/index.vue";
import ResourceInfo from "./components/ResourceInfo/index.vue";
import ExamQuestions from "./components/examQuestions/index.vue";
import TrainingHandbook from "./components/TrainingHandbook/index.vue";
import FaultQuestions from "./components/faultQuestions/index.vue";
import { Message } from "element-ui";
import { mapGetters } from "vuex";
import {
  getOperateConsoleDetail,
  changeExamStatus,
  updateExamContent,
  submitExamContent,
} from "@/api/console/operation.js";
import dayjs from 'dayjs';

export default {
  name: "",
  components: {
    CardTitle,
    BasicInfo,
    ExamQuestions,
    ResourceInfo,
    TrainingHandbook,
    FaultQuestions,
  },
  data() {
    return {
      examEnd: false,
      loading: false,
      startLoading: false,
      submitLoading: false,
      saveloading: false,
      startBtnShow: true,
      disabledExam: true,
      popPgeShow: true, //未到考试时间，倒计时蒙层页面
      beforerestTime: "", //距离考试开始剩余时间
      timerForPage: null, //距离考试开始剩余时间蒙层页面倒计时间

      info: {}, //页面信息
      timerForRest: null, //剩余时间倒计时按钮
      timerForStart: null, //考试使用时间

      timerForSave: null, //2分钟自动保存
      pastTime: "", //考试已用时间
      restTime: "", //考试剩余时间

      savedisabled: true,

      // answerInfos: [],
      refreshKey: this.$uuid(),
      showConfirm: false,
      currentScrollTop: 0,
      startTiming: false, // 是否开始计时
    };
  },
  computed: {
    // 是否故障注入
    isInjectionFault() {
      return this.info?.userTopicVo?.topicTypeId === 1;
    },
    topicTitle() {
      return this.$route.query.topicTitle;
    },
    status() {
      return this.info.userTopicVo.status;
    },

    trainingId() {
      return this.$route.query.trainingId;
    },

    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
    ]),
  },

  watch: {
    info: {
      handler(nval) {
        this.$nextTick(() => {
          this.info = nval;
        });
        if (nval) {
          const {
            currentTime,
            trainingStartTime,
            trainingEndTime,
            studentStartTime,
          } = this.info;
          // this.info.userTopicVo?.status  已生成0|已启动1|实训中2|已结束3|已终止4
          if (
            this.info.userTopicVo?.status == 2 ||
            this.info.userTopicVo?.status == 4
          ) {
            const studentStartTimeStamp = nval?.studentStartTime ? dayjs(nval?.studentStartTime).valueOf() : 0
            const trainingStartTimeStamp = dayjs(nval?.trainingStartTime).valueOf()
            if (studentStartTimeStamp <= trainingStartTimeStamp) {
              // 如果已经在实训中, 延长了开始考试时间
              this.startBtnShow = true;
            } else {
              this.startBtnShow = false;
            }
            this.disabledExam = false;
            this.savedisabled = false;
            // if (this.timerForSave) {
            //   clearInterval(this.timerForSave);
            // }
            // 每2分钟自动保存
            // this.timerForSave = setInterval(() => {
            //   this.onSave(1, null, true);
            // }, 1000);
            // 是否开始计时
            if (!this.startTiming) {
              this.startTiming = true;
              const ssTime =
                studentStartTime && +new Date(studentStartTime).getTime(); //同学开始答题时间
              const cTime = currentTime && +new Date(currentTime).getTime(); //系统当前时间
              const sTime =
                trainingStartTime && +new Date(trainingStartTime).getTime(); // 考试开始时间
              const eTime =
                trainingEndTime && +new Date(trainingEndTime).getTime(); // 考试结束时间
              let restTimeRange = (eTime - cTime) / 1000; // 考试结束时间-当前时间
              let testRangeTime = (eTime - sTime) / 1000; //考试时长
              this.restTime =
                restTimeRange > 0 ? this.showtime(restTimeRange) : "0:0:0"; // 考试剩余时间
              let pastTimeRange;
              pastTimeRange = (cTime - sTime) / 1000;
              this.pastTime =
                pastTimeRange >= testRangeTime
                  ? this.showtime(testRangeTime)
                  : this.showtime(pastTimeRange);
              if (this.timerForRest) {
                clearInterval(this.timerForRest);
              }
              this.timerForRest = setInterval(() => {
                if (restTimeRange > 0) {
                  restTimeRange -= 1;
                  this.restTime =
                    restTimeRange > 0 ? this.showtime(restTimeRange) : "0:0:0";
                  pastTimeRange += 1;
                  // this.pastTime = this.showtime(pastTimeRange);
                  this.pastTime =
                    pastTimeRange >= testRangeTime
                      ? this.showtime(testRangeTime)
                      : this.showtime(pastTimeRange);
                }
                if (restTimeRange <= 0 && !this.showConfirm) {
                  this.showConfirm = true;
                  clearInterval(this.timerForRest);
                  this.$confirm("考试时间到", "提示", {
                    confirmButtonText: "确认提交",
                    cancelButtonText: "取消",
                    showCancelButton: false, //不显示取消按钮
                    showClose: false,
                    closeOnClickModal: false,
                    type: "warning",
                  })
                    .then(() => {
                      this.savedisabled = true;
                      this.handleSubmit();
                    })
                    .catch(() => {
                      clearInterval(this.timerForSave);
                    })
                    .finally(() => {
                      this.showConfirm = false;
                    });
                }
              }, 1000);
            }
          }
        }
      },
      immediate: true,
      deep: true,
    },
  },

  methods: {
    // initData() {
    //   this.fetchOperateConsoleDetail();
    // },
    handleVisibility(arg) {
      const { target } = arg;
      if (target.visibilityState === "visible") {
        // 显示窗口
        // console.log(target.visibilityState, 'nnnnnnnnnnnnnnnn')
        // console.dir(target)
        this.fetchOperateConsoleDetail(true);
        // this.refreshTime()
      } else if (target.visibilityState === "hidden") {
        // 隐藏窗口
        // console.log(target.visibilityState, 'mmmmmmmmmmmmmmm')
        // console.dir(target)
      }
    },
    refreshTime() {
      const { trainingId, topicId } = this.$route.query;
      if (topicId) {
        getOperateConsoleDetail({
          topicId,
          userId: this.userId,
          trainingId,
        })
          .then((res) => {
            const { msg, code, data } = res || {};
            if (code === 200) {
              if (!data.userTopicVo) {
                this.startBtnShow = true;
                this.setTimerForPage(data);
              } else {
                this.popPgeShow = false;
                this.loading = false;
                const nval = data;
                if (nval) {
                  const {
                    currentTime,
                    trainingStartTime,
                    trainingEndTime,
                    studentStartTime,
                  } = nval;
                  if (
                    nval.userTopicVo?.status == 2 ||
                    nval.userTopicVo?.status == 4
                  ) {
                    const studentStartTimeStamp = nval?.studentStartTime ? dayjs(nval?.studentStartTime).valueOf() : 0
                    const trainingStartTimeStamp = dayjs(nval?.trainingStartTime).valueOf()
                    if (studentStartTimeStamp <= trainingStartTimeStamp) {
                      // 如果已经在实训中, 延长了开始考试时间
                      this.startBtnShow = true;
                    } else {
                      this.startBtnShow = false;
                    }
                    this.disabledExam = false;
                    this.savedisabled = false;
                    if (!this.startTiming) {
                      this.startTiming = true;
                      const ssTime =
                        studentStartTime && +new Date(studentStartTime).getTime(); //同学开始答题时间
                      const cTime = currentTime && +new Date(currentTime).getTime(); //系统当前时间
                      const sTime =
                        trainingStartTime && +new Date(trainingStartTime).getTime(); // 考试开始时间
                      const eTime =
                        trainingEndTime && +new Date(trainingEndTime).getTime(); // 考试结束时间
                      let restTimeRange = (eTime - cTime) / 1000; // 考试结束时间-当前时间
                      let testRangeTime = (eTime - sTime) / 1000; //考试时长
                      this.restTime =
                        restTimeRange > 0 ? this.showtime(restTimeRange) : "0:0:0"; // 考试剩余时间
                      let pastTimeRange;
                      pastTimeRange = (cTime - sTime) / 1000;
                      this.pastTime =
                        pastTimeRange >= testRangeTime
                          ? this.showtime(testRangeTime)
                          : this.showtime(pastTimeRange);
                      if (this.timerForRest) {
                        clearInterval(this.timerForRest);
                      }
                      this.timerForRest = setInterval(() => {
                        if (restTimeRange > 0) {
                          restTimeRange -= 1;
                          this.restTime =
                            restTimeRange > 0 ? this.showtime(restTimeRange) : "0:0:0";
                          pastTimeRange += 1;
                          this.pastTime =
                            pastTimeRange >= testRangeTime
                              ? this.showtime(testRangeTime)
                              : this.showtime(pastTimeRange);
                        }
                        if (restTimeRange <= 0 && !this.showConfirm) {
                          this.showConfirm = true;
                          clearInterval(this.timerForRest);
                          this.$confirm("考试时间到", "提示", {
                            confirmButtonText: "确认提交",
                            cancelButtonText: "取消",
                            showCancelButton: false, //不显示取消按钮
                            showClose: false,
                            closeOnClickModal: false,
                            type: "warning",
                          })
                            .then(() => {
                              this.savedisabled = true;
                              this.handleSubmit();
                            })
                            .catch(() => {
                              clearInterval(this.timerForSave);
                            })
                            .finally(() => {
                              this.showConfirm = false;
                            });
                        }
                      }, 1000);
                    }
                  }
                }

              }
            } else {
              if (msg == "试卷已提交") {
                this.examEnd = true;
              }
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },
    fetchOperateConsoleDetail(flag) {
      this.examEnd = false;
      this.loading = true;
      // this.loading = false;
      const { trainingId, topicId } = this.$route.query;
      // return;
      if (topicId) {
        getOperateConsoleDetail({
          topicId,
          userId: this.userId,
          trainingId,
        })
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              if (!data.userTopicVo) {
                this.startBtnShow = true;
                this.setTimerForPage(data);
              } else {
                this.popPgeShow = false;
                this.loading = false;
                this.info = data;
                if (this.info.userTopicVo?.status == 2 || this.info.userTopicVo?.status == 4) {
                  const studentStartTimeStamp = data?.studentStartTime ? dayjs(data?.studentStartTime).valueOf() : 0
                  const trainingStartTimeStamp = dayjs(data?.trainingStartTime).valueOf()
                  if (studentStartTimeStamp <= trainingStartTimeStamp) {
                    // 如果已经在实训中, 延长了开始考试时间
                    this.startBtnShow = true;
                  } else {
                    this.startBtnShow = false;
                  }
                } else {
                  this.startBtnShow = true;
                }
                if (!flag) {
                  this.refreshKey = this.$uuid();
                }
                // if (data.status == 4) {
                //   this.$confirm("考试已被终止", "提示", {
                //     confirmButtonText: "确认提交",
                //     cancelButtonText: "取消",
                //     showCancelButton: false, //不显示取消按钮
                //     showClose: false,
                //     closeOnClickModal: false,
                //     type: "warning",
                //   })
                //     .then(() => {
                //       this.handleSubmit();
                //       this.savedisabled = true;
                //       const c = setTimeout(() => {
                //         this.submitSuccessBack();
                //         clearTimeout(c);
                //       }, 1000);
                //     })
                //     .catch(() => {
                //       clearInterval(this.timerForSave);
                //     })
                //     .finally(() => {
                //       this.showConfirm = false;
                //     });
                //   return;
                // }
                return data;
              }
            } else {
              if (msg == "试卷已提交") {
                this.examEnd = true;
              }
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },

    setTimerForPage(data) {
      this.loading = false;

      const { currentTime, trainingStartTime } = data;

      const cTime = currentTime && +new Date(currentTime).getTime();
      const sTime = trainingStartTime && +new Date(trainingStartTime).getTime();

      if (cTime < sTime) {
        this.popPgeShow = true;

        let restTimeRange = (sTime - cTime) / 1000;
        this.beforerestTime = this.showtime(restTimeRange);
        if (this.timerForPage) {
          clearInterval(this.timerForPage);
        }
        this.timerForPage = setInterval(() => {
          if (restTimeRange > 1) {
            restTimeRange -= 1;
            this.beforerestTime = this.showtime(restTimeRange);
          } else {
            // this.fetchOperateConsoleDetail();
            clearInterval(this.timerForPage);
            this.popPgeShow = false;
            this.beforerestTime = "0:0:0";
          }
        }, 1000);
      } else {
        this.popPgeShow = false;
      }
    },

    showtime(time) {
      const day = Math.floor(time / (60 * 60 * 24)); //计算天数
      // console.log(day);
      const _hour = Math.floor((time / (60 * 60)) % 24); //计算小时
      const hour = day * 24 + _hour;

      const minute = Math.floor((time / 60) % 60); //计算分钟
      const seconds = Math.floor(time % 60); //计算秒数
      const value =
        this.FormTime(hour) +
        ":" +
        this.FormTime(minute) +
        ":" +
        this.FormTime(seconds);
      return value;
    },

    FormTime(data) {
      if (data > 9) {
        return data;
      }
      return `0${data}`;
    },

    // 开始答题
    startExam() {
      this.startLoading = true;
      this.disabledExam = false;
      this.savedisabled = false;
      // localStorage.setItem("isClickStart", "true");
      const { trainingId, topicId } = this.$route.query;
      changeExamStatus({
        topicId,
        userId: this.userId,
        trainingId,
      })
        .then((res) => {
          if (res.code == 200) {
            this.startLoading = false;
            this.startBtnShow = false;
            this.fetchOperateConsoleDetail();
            // 每2分钟自动保存
            // this.timerForSave = setInterval(() => {
            //   this.onSave(1, null, true);
            // }, 1000);
          } else {
            this.startLoading = false;
            Message.warning(res.msg || "系统异常");
          }
        })
        .catch((err) => {
          this.startLoading = false;
        });
    },

    //驳回
    async confirmReject(status) {
      this.handleAudit(status);
    },
    handleBack() {
      this.$router.push("/sxfwdt/wdsx/sxczt");
    },
    handleOnSave() {
      const currentQuestion = this.$refs.examQuestion?.currentQuestion;
      const answer = [
        {
          questionId: currentQuestion.questionsId,
          answer: currentQuestion.studentAnswer || "",
        },
      ];
      const params = {
        questionId: currentQuestion.questionsId,
        sceneId: currentQuestion.sceneId,
      };
      this.onSave(1, answer, params);
    },
    onSave(submitType, answer, params) {
      this.saveSubmit(submitType, answer, params);
    },

    // 保存
    saveSubmit(submitType, answer, params) {
      const { trainingId, topicId } = this.$route.query;
      const tempparams = {
        topicId,
        userId: this.userId,
        trainingId,
        buttonType: submitType,
        sceneId: params.sceneId,
        questionId: params.questionId,
        nextQuestionId: params.nextQuestionId,
        nextSceneId: params.nextSceneId,
      };

      let args = {
        ...tempparams,
        answers: Array.isArray(answer) ? answer : answer ? [answer] : [],
      };

      this.saveloading = true;
      updateExamContent(args)
        .then((res) => {
          const { data = {} } = res;
          this.saveloading = false;
          if (res.code == 200) {
            if (data.status == 4) {
              this.$confirm("考试已被终止", "提示", {
                confirmButtonText: "确认提交",
                cancelButtonText: "取消",
                showCancelButton: false, //不显示取消按钮
                showClose: false,
                closeOnClickModal: false,
                type: "warning",
              })
                .then(() => {
                  this.savedisabled = true;
                  this.handleSubmit();
                })
                .catch(() => {
                  clearInterval(this.timerForSave);
                })
                .finally(() => {
                  this.showConfirm = false;
                });
              return;
            }
            const { currentScene, nextScene } = res.data || {};
            // 保存成功
            this.info.sceneList.forEach((v) => {
              if (currentScene && currentScene.id === v.id) {
                // 更新保存的题目的场景进度信息
                v.schedule = currentScene.schedule;
                v.questionsVos.forEach((q) => {
                  const saveQuestion = (currentScene.questionsVos || []).find(
                    (t) => t.questionsId === params.questionId
                  );
                  const nextQuestion = (currentScene.questionsVos || []).find(
                    (t) => t.questionsId === params.nextQuestionId
                  );
                  // 更新已保存的课题信息
                  if (saveQuestion && q.questionsId === params.questionId) {
                    q.answerStatus = saveQuestion.answerStatus;
                    const s = args?.answers.find(
                      (v) => v.questionId === params.questionId
                    );
                    q.studentAnswer = s?.answer;
                  }
                  // 更新下一题课题信息
                  if (nextQuestion && q.questionsId === params.nextQuestionId) {
                    q.studentAnswer = nextQuestion.studentAnswer;
                  }
                });
              }
              // 2.切换场景，获取下一题目的答案信息
              if (
                nextScene &&
                params.nextSceneId &&
                params.nextSceneId === v.id
              ) {
                v.questionsVos.forEach((q) => {
                  const nextQuestion = (nextScene.questionsVos || []).find(
                    (t) => t.questionsId === params.nextQuestionId
                  );
                  if (nextQuestion && q.questionsId === params.nextQuestionId) {
                    q.studentAnswer = nextQuestion.studentAnswer;
                  }
                });
              }
            });
            if (submitType == 4) {
              Message.success(res.msg || "保存成功");
            }
          } else {
            Message.warning(res.msg);
          }
        })
        .catch((err) => {
          this.saveloading = false;
        })
        .finally(() => {
          this.saveloading = false;
          if (submitType == 3) {
            const rootConNode = this.$refs.rootCon;
            rootConNode.scrollTop = this.currentScrollTop;
          }
        });
    },
    //提交
    handleSubmit() {
      const { trainingId, topicId } = this.$route.query;
      const currentQuestion = this.$refs.examQuestion?.currentQuestion;
      const answer = [
        {
          questionId: currentQuestion.questionsId,
          answer: currentQuestion.studentAnswer || "",
        },
      ];
      const tempparams = {
        topicId,
        userId: this.userId,
        trainingId,
        sceneId: currentQuestion.sceneId,
        questionId: currentQuestion.questionsId,
        submit: 1,
      };
      let args = {
        ...tempparams,
        answers: Array.isArray(answer) ? answer : answer ? [answer] : [],
      };
      this.submitLoading = true;
      submitExamContent(args)
        .then((res) => {
          this.submitLoading = false;
          if (res.code == 200) {
            this.showConfirm = true;
            const { currentScene, nextScene } = res.data || {};
            // 保存成功
            this.info.sceneList.forEach((v) => {
              if (currentScene && currentScene.id === v.id) {
                // 更新保存的题目的场景进度信息
                v.schedule = currentScene.schedule;
                v.questionsVos.forEach((q) => {
                  const saveQuestion = (currentScene.questionsVos || []).find(
                    (t) => t.questionsId === params.questionId
                  );
                  const nextQuestion = (currentScene.questionsVos || []).find(
                    (t) => t.questionsId === params.nextQuestionId
                  );
                  // 更新已保存的课题信息
                  if (saveQuestion && q.questionsId === params.questionId) {
                    q.answerStatus = saveQuestion.answerStatus;
                    q.studentAnswer = answer?.answer;
                  }
                  // 更新下一题课题信息
                  if (nextQuestion && q.questionsId === params.nextQuestionId) {
                    q.studentAnswer = nextQuestion.studentAnswer;
                  }
                });
              }
              // 2.切换场景，获取下一题目的答案信息
              if (nextScene && nextScene.id === v.id) {
                v.questionsVos.forEach((q) => {
                  const nextQuestion = (nextScene.questionsVos || []).find(
                    (t) => t.questionsId === params.nextQuestionId
                  );
                  if (nextQuestion && q.questionsId === params.nextQuestionId) {
                    q.studentAnswer = nextQuestion.studentAnswer;
                  }
                });
              }
            });
            Message.success(res.msg || "提交成功");
            this.submitSuccessBack();
          } else {
            Message.warning(res.msg);
            this.savedisabled = false;
          }
        })
        .catch((err) => {
          this.submitLoading = false;
          this.savedisabled = false;
        })
        .finally(() => (this.submitLoading = false));
    },

    onSubmit() {
      const questionsVos = this.info.sceneList
        ?.map((v) => v.questionsVos)
        .flat(); //所有场景下题目之和

      const ruleForm = this.$refs.examQuestion?.ruleForm;
      const answerDatas = this.$refs.examQuestion?.answerDatas;
      const answers = answerDatas?.map((v) => {
        return {
          questionId: v.questionsId,
          answer: ruleForm[`answer${v.questionsId}`] || v.currentAnswer,
        };
      });

      const questionStatus = questionsVos.map((v) => v.answerStatus);

      const flag = questionStatus?.includes("未答题");
      const content = !flag
        ? "是否确认提交试卷？"
        : "您有未填写的答题，是否确认提交试卷？";
      this.$confirm(content, "提示", {
        confirmButtonText: "确认提交",
        cancelButtonText: "取消",
        closeOnClickModal: false,

        type: "warning",
      })
        .then(() => {
          // return;
          clearInterval(this.timerForSave);
          this.savedisabled = true;
          this.handleSubmit();
        })
        .catch(() => {});
    },

    //切换场景保存
    toggleTheScene(data) {
      const rootConNode = this.$refs.rootCon;
      this.currentScrollTop = rootConNode.scrollTop;
      const {
        currentAnswer,
        sceneId,
        questionId,
        nextQuestionId,
        nextSceneId,
      } = data;
      const answersLIst = [
        {
          questionId,
          answer: currentAnswer,
        },
      ];
      this.onSave(3, answersLIst, {
        sceneId,
        questionId,
        nextQuestionId,
        nextSceneId,
      });
    },
    //单个问题保存
    handleQuestionSave(data) {
      const { answerList, submitType, params } = data;
      this.onSave(submitType, answerList, params);
    },
    // 提交成功回调提示
    submitSuccessBack() {
      this.$confirm("提交成功", "提示", {
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        showCancelButton: false, //不显示取消按钮
        showClose: false,
        closeOnClickModal: false,
        type: "success",
      })
        .then(() => {
          // this.handleBack();
        })
        .catch(() => {
          // this.handleBack();
        })
        .finally(() => {
          console.log("finallyfinally");
          this.handleBack();
        });
    },
  },
  async created() {
    // await this.initData();
    const res = await this.fetchOperateConsoleDetail();
    // console.log("created", res);
  },
  async mounted() {
    // 如果已经点击了开始按钮status == 2

    // console.log("mounted", this.info);
    // const res = await this.fetchOperateConsoleDetail();
    // console.log("mounted00001", res);
    if (this.info?.userTopicVo?.status == 2) {
      this.startBtnShow = false;
      this.disabledExam = false;
      if (this.timerForSave) {
        clearInterval(this.timerForSave);
      }
      // 每2分钟自动保存
      // this.timerForSave = setInterval(this.onSave(1, null, true), 2000 * 60);
      this.savedisabled = false;
    }
    window.addEventListener('visibilitychange', this.handleVisibility)
  },
  beforeDestroy() {
    window.removeEventListener('visibilitychange', this.handleVisibility)
    clearInterval(this.timerForPage);
    if (this.timerForSave) clearInterval(this.timerForSave);
    clearInterval(this.timerForStart);
    clearInterval(this.timerForRest);
  },
};
</script>
<style lang="scss" scoped>
.rootCon {
  height: 100%;
  overflow-y: auto;
}
.activities-management {
  margin: 0 20px;
  padding: 8px 24px;
  background: #fff;
  min-height: 100%;
  ::v-deep .basicInfo {
    padding-left: 16px;
  }
  .header {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    margin-bottom: 12px;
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
  height: calc(100vh - 70px);
  background: #fff;
  padding: 20px;
  .countDown {
    padding-top: 25vh;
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

.itemCon {
  padding-top: 90px;
  // align-items: center;
  display: flex;
  flex-direction: row;
  justify-content: center;
  justify-content: center;
  align-items: center;
  font-size: 18px;
}
.cuber {
  display: block;
  width: 12px;
  height: 12px;
  background: #4fc1b0;
  margin-right: 6px;
}
.label {
  margin-right: 10px;
  font-weight: 600;
}
.text {
  font-weight: 400;
}

.startBtn {
  text-align: center;
  padding-top: 25vh;
  .start_btn {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    font-size: 20px;
    font-weight: 600;
    &.btn_loading {
      font-size: 16px;
      font-weight: 400;
    }
  }
}
</style>
