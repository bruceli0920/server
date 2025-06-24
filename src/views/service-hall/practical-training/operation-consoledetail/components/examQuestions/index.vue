<template>
  <div class="examInfo">
    <div class="header">
      <CardTitle :bg-color="bgcolor" title="题目" />
      <div class="question-count">
        <span class="answer-question-count">{{ answerQuestionCount || 0 }}</span> / <span>{{ questionTotal || 0 }}</span>
      </div>
    </div>
    <div class="wrapper">
      <div class="radios">
        <div
          v-for="(item, index) in infos.sceneList"
          :key="index"
          :name="item.id"
          class="scene-list"
        >
          <div class="scene-title">
            <span class="cube" />
            {{ item ? item.name : "" }}
            <span class="scene-score">({{ item && item.questionsVos ? item.questionsVos.reduce((sum, item) => sum + item.score, 0) : "" }}分)</span>
          </div>
          <div class="scene-desc">
            【场景介绍】：{{ item.introdution }}
          </div>
          <div
            v-for="(el, i) in item.questionsVos"
            :key="i"
            class="question-list"
            :class="{'is-actived': currentQuestionId && currentQuestionId === el.questionsId}"
            @click="handleClickQuestion(el, item)"
          >
            <el-radio v-model="currentQuestionId" fill="#00bfbf" text-color="#00bfbf" :label="el.questionsId">{{ questionTitle(el, i) }}</el-radio>
            <div class="question-answer" :class="{'has-answer': el.answerStatus == '已答题'}">
              {{ el.answerStatus }}
            </div>
          </div>
        </div>
      </div>
      <div class="questions">
        <el-form
          ref="ruleForm"
          :model="currentQuestion"
          label-width="0px"
          class="demo-ruleForm"
        >
          <el-form-item
            :key="radioValue"
            label=""
            :disabled="disabledExam"
            :prop="`answer${radioValue}`"
          >
            <div class="innercon">
              <div class="left" :class="{ 'show-answer': showAnswer }">
                {{ titleString }} {{ `${currentQuestion.orderNum}、 ` }}
                <span>{{ currentQuestion.title }}</span>
                <span class="question-score">{{ `（${currentQuestion.score || 0}分）` }}</span>
              </div>

              <div class="right" :class="{ 'show-answer': showAnswer }">
                <span
                  @click="handleFullScreen"
                ><i class="el-icon-full-screen" /></span>
                <el-button
                  v-if="showAnswer"
                  :disabled="disabledExam"
                  type="primary"
                  @click="handleShowAnswer(currentQuestion)"
                >参考答案</el-button>
                <el-button
                  :key="currentQuestion.orderNum"
                  :disabled="disabledExam"
                  type="primary"
                  @click="onQuestionSave(currentQuestion, 4)"
                >保存题目</el-button>
              </div>
            </div>
            <div class="editorCon">
              <EditorVue
                v-if="!dialogVisible"
                :key="currentQuestion.questionsId"
                ref="editorVue"
                v-model="currentQuestion.studentAnswer"
                class="editor"
                :readonly="disabledExam"
              />
            </div>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <!-- 全屏 -->
    <el-dialog
      v-if="dialogVisible"
      title=""
      :visible.sync="dialogVisible"
      :fullscreen="true"
      :show-close="false"
    >
      <CardTitle :bg-color="bgcolor" title="题目" />

      <div class="wrapper">
        <div class="questions">
          <el-form
            ref="ruleForm"
            :model="currentQuestion"
            label-width="0px"
            class="demo-ruleForm"
          >
            <el-form-item
              :key="radioValue"
              label=""
              :disabled="disabledExam"
              :prop="`answer${radioValue}`"
            >
              <div class="innercon">
                <div class="left" :class="{ 'show-answer': showAnswer }">
                  {{ titleString }} {{ `${currentQuestion.orderNum}、 ` }}

                  <span>{{ currentQuestion.title }}</span>
                </div>

                <div class="right" :class="{ 'show-answer': showAnswer }">
                  <span
                    @click="closeFullScreen"
                  >
                    <!-- <i class="el-icon-full-screen" /> -->
                    <i class="shrink-full-screen"><svg-icon icon-class="shrink" /></i>
                  </span>
                  <el-button
                    v-if="showAnswer"
                    type="primary"
                    :disabled="disabledExam"
                    @click="handleShowAnswer(currentQuestion)"
                  >参考答案</el-button>
                  <el-button
                    :key="currentQuestion.orderNum"
                    type="primary"
                    :disabled="disabledExam"
                    @click="onQuestionSave(currentQuestion, 4)"
                  >保存题目</el-button>
                </div>
              </div>
              <div class="editorCon">
                <EditorVue
                  :key="currentQuestion.questionsId"
                  ref="editorVue"
                  v-model="currentQuestion.studentAnswer"
                  class="editor"
                  :readonly="disabledExam"
                />
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-dialog>
    <!-- 参考答案 -->
    <ReferenceAnswer
      v-if="visibleAnswer"
      :data="showAnswerQuestion"
      answer-field="answerStr"
      :z="99999"
      @on-close="handleVisibleAnswer"
    />
  </div>
</template>

<script>
import CardTitle from '../CardTitle.vue'
import EditorVue from '@/views/operation/list/editor.vue'
import ReferenceAnswer from '@/views/components/reference-answer'
import { tableFileds } from './data.js'
import _ from 'lodash'

export default {
  name: '',
  components: { CardTitle, EditorVue, ReferenceAnswer },
  props: {
    infos: {}, // userQuestionsVoList
    disabledExam: { type: Boolean, default: true }
  },
  data() {
    return {
      bgcolor: '#4fc1b0',
      tableFiled: tableFileds,
      curRow: null,
      soloSaveLoading: false,
      radioValue: null,
      dialogVisible: false,
      switchScene: false, // 是否切换场景
      showAnswerQuestion: null,
      visibleAnswer: false,
      currentQuestionId: '', // 当前选中的题目id
      currentQuestion: {} // 当前选中的题目
    }
  },
  computed: {
    showAnswer() {
      return this.infos?.userTopicVo?.answerSwitch == 2
    },
    answerQuestionCount() {
      const allQuestionList = (this.infos.sceneList || []).map(v => v.questionsVos)?.flat() || []
      return allQuestionList.filter(v => v.answerStatus === '已答题').length
    },
    questionTotal() {
      const allQuestionList = (this.infos.sceneList || []).map(v => v.questionsVos)?.flat() || []
      return allQuestionList.length
    },
    titleString() {
      if (this.infos?.userTopicVo?.isInjectionFault == 1) {
        return '步骤'
      }
      return '题目'
    }
  },
  created() {
    this.initData()
  },
  methods: {
    initData() {
      (this.infos?.sceneList || []).forEach((s, sIndex) => {
        (s.questionsVos || []).forEach((q, qIndex) => {
          q.orderNum = qIndex + 1
          if (sIndex == 0 && qIndex == 0) {
            this.currentQuestion = q
            this.currentQuestionId = q.questionsId
          }
        })
        if (sIndex == 0) {
          this.curRow = s
        }
      })
    },
    handleClickQuestion(question, scene) {
      // 关闭参考答案窗口
      this.visibleAnswer = false
      // 备份切换题目之前的场景和题目
      const beforScene = _.cloneDeep(this.curRow)
      const beforQuestion = _.cloneDeep(this.currentQuestion)
      const beforQuestionId = beforQuestion.questionsId
      // 设置切换后当前的题目和场景
      this.curRow = scene
      this.currentQuestionId = question.questionsId
      this.currentQuestion = question
      // 切换场景
      if (beforScene.id !== this.curRow.id) {
        if (this.infos?.userTopicVo?.status == 2 || !this.disabledExam) {
          this.$emit('toggleScene', {
            currentAnswer: beforQuestion.studentAnswer || '',
            sceneId: beforScene.id,
            questionId: beforQuestionId,
            nextQuestionId: this.currentQuestionId || '',
            nextSceneId: this.curRow.id || ''
          })
        }
        return
      }
      // 只切换了题目
      if (beforQuestionId !== this.currentQuestionId) {
        this.onQuestionSave(beforQuestion, 2, this.currentQuestion)
      }
    },
    // 打开全屏
    handleFullScreen() {
      this.visibleAnswer = false // 关闭参考答案窗口
      this.dialogVisible = true // 打开全屏答题窗口
    },
    // 关闭全屏
    closeFullScreen() {
      this.visibleAnswer = false // 关闭参考答案窗口
      this.dialogVisible = false // 关闭全屏答题窗口
    },
    onQuestionSave(question, submitType, nextQuestion) {
      this.soloSaveLoading = true
      const answerList = {
        questionId: question.questionsId || '',
        answer: question.studentAnswer || ''
      }
      const params = {
        sceneId: this.curRow?.id || '',
        questionId: question.questionsId || '',
        nextQuestionId: submitType === 4 ? '' : nextQuestion.questionsId
      }
      this.$emit('onQuestionSave', { answerList, submitType, params })
    },
    // 打开参考答案
    handleShowAnswer(question) {
      this.showAnswerQuestion = question
      this.visibleAnswer = !this.visibleAnswer
    },
    // 关闭参考答案
    handleVisibleAnswer() {
      this.visibleAnswer = false
    },
    questionTitle(item, i) {
      const isInjectionFault = this.infos?.userTopicVo?.isInjectionFault
      // 如果是故障注入
      if (isInjectionFault && isInjectionFault == 1) {
        // return `步骤${i + 1}：${item.title}(${item.score}分)`
        return `步骤${i + 1}`
      }
      return `题目${i + 1}`
    }
  }
}
</script>

<style lang="scss" scoped>
.examInfo {
  padding-top: 16px;
  padding-left: 16px;
  .header {
    display: flex;
    justify-content: space-between;
    .question-count {
      padding: 6px 48px;
      background: orange;
      font-size: 16px;
      font-weight: bolder;
      color: white;
      .answer-question-count {
        color: #09b28e;
      }
    }
  }
  .cardStyle {
    background: #4fc1b0;
  }
  .editorCon {
    border: 1px solid #4fc1b0;
    border-top: none;

    .editor {
      border: none !important;
    }
    // 隐藏富文本组件的菜单
    ::v-deep .w-e-toolbar {
      display: none;
    }
    // 隐藏富文本组件选中内容后触发的的菜单
    ::v-deep .w-e-hover-bar {
      display: none;
    }
  }
  .innercon {
    position: relative;
    display: flex;
    padding: 12px 20px;
    border: 1px solid #4fc1b0;
    background: #e6f7f4;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    align-items: flex-start;
    align-items: center;
    .question-score {
      color: #09b28e;
    }
    .left {
      width: calc(100% - 108px);
      line-height: 20px;
      font-size: 14px;
      &.show-answer {
        width: calc(100% - 216px);
      }
    }

    .right {
      position: absolute;
      right: 16px;
      top: 6px;
      text-align: left;
      width: 108px;
      display: flex;
      align-items: center;
      justify-content: space-around;
      &.show-answer {
        width: 216px;
      }
      span {
        position: absolute;
        right: -12px;
        top: -12px;
        ::v-deep .el-icon-full-screen {
          font-weight: 600;
          cursor: pointer;
        }
      }

      ::v-deep.el-button {
        height: 28px;
        width: 98px;
      }

      ::v-deep.el-button + .el-button,
      .el-checkbox.is-bordered + .el-checkbox.is-bordered {
        margin: 0;
      }
      .shrink-full-screen {
        cursor: pointer;
      }
    }

    .innertable {
      margin-left: 60px;
    }
  }

  .wrapper {
    border: 2px solid #4fc1b0;
    padding: 20px;
    display: flex;
    align-items: flex-start;

    .title {
      display: flex;
      align-items: flex-start;
      font-size: 16px;
      margin-bottom: 16px;
    }
    .cuber {
      display: block;
      width: 14px;
      height: 14px;
      background: #4fc1b0;
      margin-right: 6px;
      margin-top: 2px;
    }
    .title-name {
      font-weight: 600;
    }
    .radios {
      max-height: 500px;
      overflow: auto;
      width: 380px;
      margin-right: 24px;
      border-right: 1px solid #999999;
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
          .scene-score {
            color: #09b28e;
          }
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
        .question-answer {
          color: #d9001b;
          &.has-answer {
            color: #00bfbf;
          }
        }
      }
    }

    .questions {
      flex: 1;
      width: calc(100% - 381px);
      ::v-deep .el-form-item {
        margin: 0;
      }
    }
  }
  .curow {
    padding-left: 16px;
  }
  ::v-deep .togrow {
    .el-button {
      height: 28px;
    }
  }

  .outer {
    width: 90%;
    background: lightgrey;
  }
  .innertext {
    padding-left: 8px;
    font-size: 12px;
  }
  .describes {
    margin-left: 20px;
  }
}
::v-deep .edit-container {
  z-index: 999;
}
</style>
