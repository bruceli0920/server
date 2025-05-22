<template>
  <el-dialog append-to-body title="答题详情" :fullscreen="true" :visible.sync="dialogVisible" custom-class="answer-detail" center :show-close="false" @close="handleClose">
    <template #title>
      <div class="dialog-title">
        <div class="custom-title">{{ data.trainingName }}</div>
        <div class="title-button" @click="dialogVisible = false">
          <i class="el-icon-arrow-left" />返回
        </div>
      </div>
    </template>
    <div class="main">
      <div class="main-left">
        <div
          v-for="(item, index) in tableData"
          :key="index"
          :name="item.id"
          class="scene-list"
        >
          <div class="scene-title">
            <span class="cube" />
            {{ converNumber(index + 1) == "十十" ? converNumber(index + 1).substring(1, 0): converNumber(index + 1) }}、{{ item.sceneName }} ({{ getTotalScore(item) }}分)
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
            <el-radio v-model="currentQuestionId" fill="#00bfbf" text-color="#00bfbf" :label="el.questionsId">题目{{ i + 1 }}</el-radio>
            <div class="question-status" :class="{'has-answer': el.status === '已答题'}">
              {{ el.status || '未答题' }}
            </div>
          </div>
        </div>
      </div>
      <div v-if="currentQuestion" class="content">
        <div class="question-name">
          {{ `${currentQuestion.orderNum || 1}、${currentQuestion.title}(${currentQuestion.score}分)` }}
        </div>
        <div class="answer-content">
          <editor-vue ref="editorVue" v-model="currentQuestion.studentAnswerStr" class="text" :readonly="true" />
        </div>
      </div>
      <div v-else class="content empty-content">暂无数据</div>
    </div>
  </el-dialog>
</template>

<script>
import EditorVue from '@/views/operation/list/editor.vue'
import api from '@/api/score/index.js'
import { mapGetters } from 'vuex'

export default {
  name: 'ViewAnswerDetail',
  components: {
    EditorVue
  },
  props: {
    value: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogVisible: false,
      tableData: [],
      currentQuestionId: '', // 当前选中的题目id
      currentQuestion: null // 当前选中的题目
    }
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
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal
      },
      immediate: true
    }
  },
  mounted() {
    this.initData()
  },
  beforeDestroy() {
  },
  methods: {
    initData() {
      console.log(this.data)
      const params = {
        trainingTopicPracticeId: this.data.id,
        roleId: this.nowRoleId,
        userId: this.userId
        // trainingTopicPracticeId: 581,
        // roleId: 15,
        // userId: 24
      }
      api
        .traineesscore(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          this.loading = false
          if (code === 200) {
            this.activityInfo = data
            this.tableData = data.topicSceneScoringVos
            this.tableData.forEach((el, topicIndex) => {
              el.questionsScoringVos.forEach((e, questInIndex) => {
                const currentJudesInfo = e?.judgeScoreVoList?.find(j => j.judgeId == this.userId)
                this.$set(e, 'isShow', false)
                this.$set(e, 'studentScore', currentJudesInfo?.score)
                this.$set(e, 'reason', currentJudesInfo?.reason)
                if (topicIndex == 0 && questInIndex == 0) {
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
              })
            })
          } else {
            this.$message.warning(msg)
          }
        })
    },
    converNumber(num) {
      const units = ['', '十', '百', '千']
      const numbers = [
        '零',
        '一',
        '二',
        '三',
        '四',
        '五',
        '六',
        '七',
        '八',
        '九'
      ]
      let str = ''
      num = num.toString()
      for (let i = 0; i < num.length; i++) {
        str += numbers[num[i]] + units[num.length - i - 1]
      }
      return str.replace(/零+/g, '十').replace(/^一十/, '十')
    },
    getTotalScore(sceneItem) {
      if (sceneItem.questionsScoringVos) {
        return sceneItem.questionsScoringVos?.reduce((totalScore, questionScoring) => totalScore + questionScoring.score, 0) || 0
      }
      return 0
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
    handleClose() {
      this.$emit('input', false)
      this.$emit('on-close', false)
    },
    // 刷新页面
    handleRefresh() {
      this.initData()
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .answer-detail {
    display: flex;
    flex-direction: column;
    background-color: #0f837a;
    color: #ffffff;
    background: transparent;
    .el-dialog__header {
        border-bottom: none;
    }
    .el-dialog__body {
        height: calc(100% - 54px);
        background-color: #12171e;
        padding: 0 16px;
        background: transparent;
    }
    .el-dialog__wrapper {
        top: -1px;
        background-image: url('~@/assets/image/lg-screen-bg.jpg');
    }
}
.el-dialog__wrapper {
    top: -1px;
    background-image: url('~@/assets/image/lg-screen-bg.jpg');
}
.custom-title {
    text-align: center;
    font-size: 21px;
    font-weight: 600;
    flex: 1;
}
.dialog-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title-button {
        // color: #09b28e;
        color: #ffffff;
        font-size: 18px;
        cursor: pointer;
    }
}
.main {
    padding: 16px;
    overflow: auto;
    border: 1px solid #09b28e;
    display: flex;
    justify-content: space-between;
    color: #ffffff;
    .main-left {
        height: 100%;
        overflow: auto;
        width: 350px;
        margin-right: 24px;
        border-right: 1px solid #FFFFFF;
        padding-right: 16px;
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
            background-color: #ffffff;
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 16px;
            cursor: pointer;
            &.is-actived {
                background-color: #eefbfb;
            }
            .question-status {
                color: #d9001b;
                &.has-answer {
                    color: #00bfbf;
                }
            }
        }
    }
    .content {
        width: calc(100% - 372px);
        display: flex;
        flex-direction: column;
        .question-name {
            line-height: 20px;
            font-size: 14px;
            margin-bottom: 16px;
            padding-right: 28px;
            position: relative;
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
::v-deep .w-e-text-container {
    background-color: transparent;
    color: #ffffff;
}
::v-deep .edit-container {
    border-color: #ffffff;
}
</style>

