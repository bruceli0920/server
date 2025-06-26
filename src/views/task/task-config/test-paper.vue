<template>
  <div class="test-paper">
    <div v-for="(item,index) in testPaperList" :key="item.id" class="test-paper-list">
      <div class="test-paper-header">
        <div v-if="testPaperList.length && testPaperList.length > 1" class="title">
          <el-button type="primary">{{ `试卷${index + 1}` }}</el-button>
        </div>
        <div class="topic-info">
          <div class="topic-info-item item-30">{{ `课题${index + 1}：${item.name}` }}</div>
          <!-- <div class="topic-info-item item-25">{{`（共计${setTotalScore(item)}分，考试时间${setTotalTimeConsuming(item)}min）`}}</div> -->
          <div class="topic-info-item item-25">{{ `（共计${setTotalScore(item)}分，考试时间${item.duration || 0}分钟）` }}</div>
          <div class="topic-info-item item-15">{{ `课题分类：${item.topicTypeName}` }}</div>
          <div class="topic-info-item item-15">{{ `云平台：${item.platformName}` }}</div>
          <div class="topic-info-item item-15">{{ `场景类别：${item.categoryName}` }}</div>
        </div>
      </div>
      <div class="test-paper-main">
        <div v-for="(sceneItem,inde) in item.sceneVos" :key="sceneItem.id" class="scene-list">
          <div class="scene-title">{{ `${inde + 1}.${sceneItem.name}（${sceneItem.score || 0}分）` }}</div>
          <div class="scene-main">
            <div class="scene-desc">{{ `场景介绍：${sceneItem.introdution || '--'}` }}</div>
            <div class="scene-content">
              <div v-for="(questionItem,ind) in sceneItem.questionList" :key="questionItem.id" class="question-list">
                <div class="title">{{ `（${ind + 1}）` }}</div>
                <div class="text">{{ `${questionItem.title}（${questionItem.score || 0}分）` }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { queryQuestionByScene } from '@/api/task/index.js'
import _ from 'lodash'
export default {
  name: 'TestPaper',
  props: {
    basicData: {
      type: Object,
      default: () => []
    },
    showTestPaper: {
      type: Array,
      default: () => []
    },
    // 是否预览校验试卷
    isCheckTest: {
      type: Boolean,
      default: false
    },
    // 校验试卷列表
    checkTestPaper: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      testPaperList: []
    }
  },
  mounted() {
    if (this.isCheckTest) {
      this.initCheckData()
    } else {
      this.initData()
    }
  },
  methods: {
    initData() {
      this.testPaperList = _.cloneDeep(this.basicData.topicVos)
      if (this.showTestPaper.length) {
        this.testPaperList = this.testPaperList.filter(v => {
          return this.showTestPaper.indexOf(v.id) !== -1
        })
      }
      this.testPaperList.forEach(v => {
        v.sceneVos.forEach(async s => {
          try {
            const res = await queryQuestionByScene({ sceneId: s.id || '' })
            this.$set(s, 'questionList', res.data || [])
            const score = (res.data || []).reduce((count, current) => {
              return count + current.score
            }, 0)
            const timeConsuming = (res.data || []).reduce((count, current) => {
              return count + current.timeConsuming
            }, 0)
            this.$set(s, 'score', score)
            this.$set(s, 'timeConsuming', timeConsuming)
          } catch (error) {
            this.$set(s, 'questionList', [])
            this.$set(s, 'score', 0)
          }
        })
      })
    },
    initCheckData() {
      this.testPaperList = _.cloneDeep(this.basicData.topicVos)
      if (this.showTestPaper.length) {
        this.testPaperList = this.testPaperList.filter(v => {
          return this.showTestPaper.indexOf(v.id) !== -1
        })
      }
      this.checkTestPaper.forEach(v => {
        v.sceneId = v.questionsList?.[0]?.sceneId || ''
      })
      this.testPaperList.forEach(v => {
        v.sceneVos.forEach(s => {
          try {
            const res = this.checkTestPaper.find(v => v.sceneId === s.id) || {}
            this.$set(s, 'questionList', res.questionsList || [])
            const score = (res.questionsList || []).reduce((count, current) => {
              return count + current.score
            }, 0)
            const timeConsuming = (res.questionsList || []).reduce((count, current) => {
              return count + current.timeConsuming
            }, 0)
            this.$set(s, 'score', score)
            this.$set(s, 'timeConsuming', timeConsuming)
          } catch (error) {
            this.$set(s, 'questionList', [])
            this.$set(s, 'score', 0)
          }
        })
      })
    },
    setTotalScore(item) {
      const totalScore = (item.sceneVos || []).reduce((count, current) => {
        return count + (current.score ?? 0)
      }, 0)
      return totalScore
    },
    setTotalTimeConsuming(item) {
      const totalTimeConsuming = (item.sceneVos || []).reduce((count, current) => {
        return count + current.timeConsuming
      }, 0)
      return totalTimeConsuming
    }
  }
}
</script>

<style lang="scss" scoped>
.test-paper {
    overflow: hidden;
    .test-paper-list {
        .test-paper-header {
            .title {
                margin-bottom: 8px;
            }
            .topic-info {
                display: flex;
                height: 56px;
                background-color: #fff;
                padding: 0 16px;
                align-items: center;
                .topic-info-item {
                    line-height: 32px;
                    height: 32px;
                    width: 20%;
                }
                .item-15 {
                    width: 15%;
                }
                .item-25 {
                    width: 25%;
                }
                .item-30 {
                    width: 30%;
                }
            }
        }
        .test-paper-main {
            margin: 16px 0 16px 32px;
            .scene-list {
                margin-bottom: 16px;
            }
            .scene-title {
                background-color: #fff;
                height: 56px;
                line-height: 56px;
                padding: 0 16px;
            }
            .scene-main {
                background-color: rgb(129, 211, 248);
                padding: 16px 32px;
                .scene-desc {
                    min-height: 32px;
                    line-height: 20px;
                    margin-bottom: 8px;
                }
            }
        }
        .scene-content {
            padding: 8px 0 16px 24px;
            .question-list {
                padding: 16px 16px;
                background-color: #fff;
                margin-bottom: 12px;
                display: flex;
                align-items: flex-start;
                .title {
                    margin-right: 4px;
                    line-height: 24px;
                }
                .text {
                    line-height: 24px;
                }
            }
        }
    }
}
</style>
