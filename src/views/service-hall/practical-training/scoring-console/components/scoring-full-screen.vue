<template>
  <el-dialog title="评分详情" :fullscreen="true" :visible.sync="dialogVisible" :modal="false" :show-close="false" custom-class="scoring-full" @close="handleClose">
    <template #title>
      <div class="dialog-title">
        <div>{{ title }}</div>
        <div class="title-button" @click="handleClose">
          <i class="shrink-full-screen"><svg-icon icon-class="shrink" /></i>
        </div>
      </div>
    </template>
    <div class="content">
      <div class="question-name">
        {{ `${data.orderNum || 1}、${data.title}(${data.score}分)` }}
      </div>
      <div class="question-btn">
        <div v-if="true" class="answer-btn">
          <el-button plain @click="showAnswer">参考答案</el-button>
        </div>
        <div v-if="data.judgmentCriteria" class="tip-btn">
          <el-popover
            placement="top-start"
            width="200"
            trigger="hover"
            :content="data.judgmentCriteria"
            size="small"
          >
            <el-button slot="reference" plain>
              评分标准<i class="el-icon-info" />
            </el-button>
          </el-popover>
        </div>
        <div class="score-btn">
          <span class="score-btn-label">评分：</span>
          <el-input
            v-model="data.studentScore"
            placeholder="请输入分值"
            @input="handleInput(data)"
          />
        </div>
        <div class="score-btn">
          <span class="score-btn-label">评分理由：</span>
          <el-input
            v-model="data.reason"
            placeholder="请输入分值"
          />
        </div>
      </div>
      <div class="answer-content">
        <editor-vue ref="editorVue" v-model="data[contentValue]" class="text" :readonly="true" />
      </div>
    </div>
    <ReferenceAnswer
      v-if="visibleAnswer"
      :data="data"
      answer-field="answerStr"
      :z="99999"
      @on-close="handleVisibleAnswer"
    />
  </el-dialog>
</template>

<script>
import EditorVue from '@/views/operation/list/editor.vue'
import ReferenceAnswer from '@/views/components/reference-answer'
export default {
  name: 'ScoringFullScreen',
  components: {
    EditorVue,
    ReferenceAnswer
  },
  props: {
    value: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    },
    contentValue: {
      type: String,
      default: 'studentAnswer'
    }
  },
  data() {
    return {
      title: '评分详情',
      dialogVisible: false,
      visibleAnswer: false
    }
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

  },
  methods: {
    handleClose() {
      this.visibleAnswer = false
      this.$emit('input', false)
      this.$emit('on-close', false)
    },
    handleSave() {
      this.$emit('input', false)
      this.$emit('on-close', false)
    },
    handleInput(el) {
      el.studentScore = this.validateScore(el.studentScore, el.score)
    },
    validateScore(val, maxScore) {
      const valueStr = String(val)
      let validValue = valueStr.replace(/[^\d.-]/g, '')
      if (validValue.includes('-')) {
        return null
      }
      const decimalCount = (validValue.match(/\./g) || []).length
      if (decimalCount > 1) {
        validValue = validValue.slice(0, -1)
      }
      const num = parseFloat(validValue)
      if (isNaN(num) || num < 0 || num > maxScore) {
        return null
      } else {
        return num.toString()
      }
    },
    showAnswer() {
      this.visibleAnswer = !this.visibleAnswer
    },
    handleVisibleAnswer() {
      this.visibleAnswer = false
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body {
    height: calc(100% - 56px);
    padding: 0;
}
::v-deep .el-dialog.is-fullscreen {
    overflow: hidden;
}
::v-deep .scoring-full {
  .el-dialog__header {
    background-color: #4fc1b0;
    height: 46px !important;
  }
}
.dialog-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 0 16px;
    .title-button {
        font-size: 20px;
        cursor: pointer;
    }
}
.content {
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 8px 24px 16px 24px;
    overflow: hidden;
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
</style>
