<template>
  <div class="examInfo">
    <div class="tableCon">
      <el-table
        :data="sceneList"
        style="width: 100%"
        :row-class-name="addRowIndex"
        @row-click="handleRowClick"
        row-key="id"
        highlight-current-row
        ref="table"
        :expand-row-keys="expandRowkeys"
      >
        <!-- <el-table-column prop="describes" type="expand">
          <template slot-scope="props">
            <div class="describes">
              <span>场景描述：</span>{{ props.row.introdution }}
            </div>
          </template>
        </el-table-column> -->

        <el-table-column width="180" label="序号" prop=""
          ><template slot-scope="scope">
            {{ scope.$index + 1 }}
          </template>
        </el-table-column>

        <el-table-column
          v-for="(column, idx) in tableFiled"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
          :width="column.width"
          :min-width="column.minWidth"
        >
        </el-table-column>

        <el-table-column :min-width="360" label="答题进度" prop="schedule"
          ><template slot-scope="scope">
            <div class="outer">
              <div
                class="inner"
                :style="`width:${scope.row.schedule}%;background:#4fc1b0`"
              >
                <div class="innertext">
                  {{
                    scope.row.schedule > 0
                      ? `${scope.row.schedule}%`
                      : scope.row.schedule
                  }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column width="260" label="操作" prop="name"
          ><template slot-scope="scope">
            <div>
              <div class="curow" v-if="scope.row.id == curRow.id">
                当前实验场景
              </div>
              <div v-else class="togrow">
                <el-button
                  type="primary"
                  size="small"
                  @click.stop="handleTogle(scope.row)"
                  >切换实验场景</el-button
                >
              </div>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <CardTitle :bgColor="bgcolor" title="题目"></CardTitle>

    <div class="wrapper">
      <div class="radios">
        <div class="title">
          <span class="cuber"></span>
          <span class="title-name"
            >{{ curRow ? curRow.name : "" }}({{
              curRow && curRow.questionsVos
                ? curRow.questionsVos.reduce((sum, item) => sum + item.score, 0)
                : ""
            }}
            分)</span
          >
        </div>
        <el-radio-group
          :disabled="disabledExam"
          v-model="radioValue"
          @change="handleRadioChange"
        >
          <el-radio
            v-for="(el, index) in questionsVos"
            :key="index"
            :label="el.questionsId"
          >
            <span class="questionwrapper">
              <span> 题目{{ index + 1 }} ({{ el.score }}分)</span>
              <span
                :class="el.answerStatus == '未答题' ? 'isRed' : 'isGreen'"
                >{{ el.answerStatus }}</span
              >
            </span>
          </el-radio>
        </el-radio-group>
      </div>

      <div class="questions">
        <el-form
          ref="ruleForm"
          :model="ruleForm"
          :rules="rules"
          label-width="0px"
          class="demo-ruleForm"
        >
          <!-- v-for="(el, index) in questionsVos" -->
          <el-form-item
            :key="radioValue"
            label=""
            :disabled="disabledExam"
            :prop="`answer${radioValue}`"
          >
            <div class="innercon">
              <div class="left" :class="{ 'show-answer': showAnswer }">
                题目 {{ `${currentQuestion.idx + 1}、 ` }}

                <span>{{ currentQuestion.title }}</span>
              </div>

              <div class="right" :class="{ 'show-answer': showAnswer }">
                <span @click="handleFullScreen"
                  ><i class="el-icon-full-screen"></i
                ></span>
                <el-button
                  v-if="showAnswer"
                  :disabled="disabledExam"
                  type="primary"
                  @click="handleShowAnswer(currentQuestion)"
                  >参考答案</el-button
                >
                <el-button
                  :disabled="disabledExam"
                  type="primary"
                  :key="currentQuestion.idx"
                  @click="onQuestionSave(currentQuestion.questionsId, 4)"
                  >保存题目</el-button
                >
              </div>
            </div>
            <div class="editorCon">
              <EditorVue
                v-if="!dialogVisible"
                ref="editorVue"
                class="editor"
                v-model="ruleForm[`answer${currentQuestion.questionsId}`]"
                :readonly="disabledExam"
              ></EditorVue>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <div class="btns" v-if="sceneList.length > 1">
      <el-button
        type="primary"
        :disabled="upDisabled"
        @click="goBefore"
        :loading="upLoading"
        >上一题</el-button
      >
      <el-button
        type="primary"
        @click="goNext"
        :loading="nextLoading"
        :disabled="nextDisabled"
        >下一题</el-button
      >
    </div>
    <!-- 全屏 -->
    <el-dialog
      v-if="dialogVisible"
      title=""
      :visible.sync="dialogVisible"
      :fullscreen="true"
      :show-close="false"
    >
      <CardTitle :bgColor="bgcolor" title="题目"></CardTitle>

      <div class="wrapper">
        <div class="questions">
          <el-form
            ref="ruleForm"
            :model="ruleForm"
            :rules="rules"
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
                  题目 {{ `${currentQuestion.idx + 1}、 ` }}

                  <span>{{ currentQuestion.title }}</span>
                </div>

                <div class="right" :class="{ 'show-answer': showAnswer }">
                  <span @click="closeFullScreen"
                    ><i class="el-icon-full-screen"></i
                  ></span>
                  <el-button
                    v-if="showAnswer"
                    type="primary"
                    :disabled="disabledExam"
                    @click="handleShowAnswer(currentQuestion)"
                    >参考答案</el-button
                  >
                  <el-button
                    type="primary"
                    :disabled="disabledExam"
                    :key="currentQuestion.idx"
                    @click="onQuestionSave(currentQuestion.questionsId, 4)"
                    >保存题目</el-button
                  >
                </div>
              </div>
              <div class="editorCon">
                <EditorVue
                  :key="currentQuestion.questionsId"
                  ref="editorVue"
                  class="editor"
                  v-model="ruleForm[`answer${currentQuestion.questionsId}`]"
                  :readonly="disabledExam"
                ></EditorVue>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </el-dialog>
    <ReferenceAnswer
      v-if="visibleAnswer"
      :data="showAnswerQuestion"
      answerField="answerStr"
      @on-close="handleVisibleAnswer"
      :z="99999"
    />
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import EditorVue from "@/views/operation/list/editor.vue";
import ReferenceAnswer from "@/views/components/reference-answer";
import { tableFileds } from "./data.js";
import _ from "lodash";

export default {
  name: "",
  components: { CardTitle, EditorVue, ReferenceAnswer },
  props: {
    infos: {}, //userQuestionsVoList
    disabledExam: { type: Boolean, default: true },
  },
  data() {
    return {
      bgcolor: "#4fc1b0",
      tableFiled: tableFileds,
      tableData: [],
      upLoading: false,
      nextLoading: false,
      curRow: null,
      rules: {},
      ruleForm: {},
      answerDatas: [],
      expandRowkeys: [],
      soloSaveLoading: false,
      radioValue: null,
      dialogVisible: false,
      switchScene: false, // 是否切换场景
      showAnswerQuestion: null,
      visibleAnswer: false,
    };
  },
  computed: {
    showAnswer() {
      return this.infos?.userTopicVo?.answerSwitch == 2;
    },
    questionsVos() {
      const id = this.curRow?.id;

      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      const ruleForm = {};
      questionsVos?.map((v) => {
        const key = `answer${v.questionsId}`;
        ruleForm[key] = v.studentAnswer;
      });
      this.ruleForm = ruleForm;

      return questionsVos;
    },

    currentQuestion() {
      const _curRadio = this.radioValue;
      const id = this.curRow?.id;
      let curquertion;
      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      curquertion = questionsVos.find((v, idx) => v.questionsId == _curRadio);
      let curquertionIdx = questionsVos.findIndex(
        (v, idx) => v.questionsId == _curRadio
      );
      if (curquertionIdx === -1) {
        curquertionIdx = 0;
        curquertion = questionsVos[0];
        this.radioValue = questionsVos[0]?.questionsId;
      }
      return { ...curquertion, idx: curquertionIdx };
    },
    sceneList() {
      return this.infos.sceneList || [];
    },

    upDisabled() {
      const id = this.curRow?.id;
      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      const firstId = questionsVos?.[0]?.questionsId || '';
      return this.radioValue == firstId;
    },
    nextDisabled() {
      const id = this.curRow?.id;
      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      const lastId = questionsVos?.[questionsVos?.length - 1]?.questionsId || '';
      return this.radioValue == lastId;
    },
  },

  watch: {
    infos: {
      handler(nval) {
        this.answerDatas =
          nval?.sceneList?.map((v) => v.questionsVos)?.flat() || [];
        if (!this.curRow) {
          this.curRow = nval?.sceneList?.[0] || {};

          this.expandRowkeys = [nval?.sceneList?.[0].id];

          this.radioValue = nval?.sceneList?.[0].questionsVos[0].questionsId;
          this.$nextTick(() => {
            this.$refs.table?.setCurrentRow(nval?.sceneList?.[0]);
          });
        }
      },
      immediate: true,
      deep: true,
    },

    radioValue: {
      handler(nval, oval) {
        if (nval && oval && nval !== oval) {
          this.visibleAnswer = false;
          // 如果切换场景
          if (this.switchScene) {
            this.switchScene = false;
          } else {
            this.onQuestionSave(oval, 2, nval);
          }
        }
        // console.log(nval, oval);
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    handleFullScreen() {
      this.visibleAnswer = false; // 关闭参考答案窗口
      this.dialogVisible = true; // 打开全屏答题窗口
    },

    closeFullScreen() {
      this.visibleAnswer = false; // 关闭参考答案窗口
      this.dialogVisible = false; // 关闭全屏答题窗口
    },
    addRowIndex({ row, rowIndex }) {
      row.index = rowIndex;
    },

    async handleRadioChange(value) {
      this.radioValue = value;
    },
    handleRowClick(row, column, event) {
      if (row.id === this.curRow.id) return;
      this.handleTogle(row);
    },
    handleTogle(row) {
      const beforScene = _.cloneDeep(this.curRow);
      const beforQuestion = _.cloneDeep(this.currentQuestion);
      const beforQuestionId = beforQuestion.questionsId;
      this.curRow = row;
      this.expandRowkeys = [row.id];
      this.radioValue = row.questionsVos[0].questionsId;
      this.switchScene = true;
      if (this.infos?.userTopicVo?.status == 2 || !this.disabledExam) {
        // const datas = this.composeFormDatas(); // ..._.cloneDeep(this.currentQuestion),
        this.$emit("toggleScene", {
          currentAnswer: this.ruleForm[`answer${beforQuestionId}`],
          sceneId: beforScene.id,
          questionId: beforQuestionId,
          nextQuestionId: row?.questionsVos?.[0]?.questionsId || "",
          nextSceneId: row.id,
        });
      }
    },

    goBefore() {
      let upRadioValue;
      const _curRadio = this.radioValue;
      const id = this.curRow?.id;
      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      questionsVos?.map((v, index) => {
        if (v.questionsId == _curRadio && index != 0) {
          const idx = index - 1;
          const _upRadioValue = questionsVos[idx].questionsId;
          upRadioValue = _upRadioValue;
        }
      });

      // this.onQuestionSave(this.currentQuestion); //保存当前题目
      this.radioValue = upRadioValue;
    },
    goNext() {
      let nextRadioValue;
      const _curRadio = this.radioValue;
      const id = this.curRow?.id;
      const questionsVos =
        this.infos?.sceneList?.find((v) => v.id == id)?.questionsVos || [];
      questionsVos?.map((v, index) => {
        if (v.questionsId == _curRadio && index != questionsVos.lenghth - 1) {
          const idx = index + 1;

          const _nextRadioValue = questionsVos[idx].questionsId;
          nextRadioValue = _nextRadioValue;
        }
      });

      // this.onQuestionSave(this.currentQuestion);
      this.radioValue = nextRadioValue;
    },
    setFirstHight() {
      this.sceneList.forEach((item) => {
        this.$refs.table?.setCurrentRow(this.infos.sceneList[0]);
        this.expandRowkeys = [this.infos.sceneList[0].id];
      });
    },

    //切换场景保存组装数据
    //  answerDatas:[{...,answerlist:[]},{}]
    composeFormDatas() {
      const datas = this.answerDatas?.map((ele) => {
        return {
          ...ele,
          currentAnswer: this.ruleForm[`answer${ele.questionsId}`],
        };
      });

      this.answerDatas = datas;
      return datas;
    },

    onQuestionSave(questionsId, submitType, nextQuestionId) {
      //当前题目答案
      if (!questionsId) questionsId = this.currentQuestion.questionsId;
      const answerList = {
        questionId: questionsId,
        answer: this.ruleForm[`answer${questionsId}`] || "",
      };
      //所有题目答案
      this.answerDatas = this.answerDatas?.map((ele) => {
        if (ele.questionsId == questionsId) {
          return {
            ...ele,
            currentAnswer: this.ruleForm[`answer${ele.questionsId}`],
          };
        }
        return ele;
      });
      this.soloSaveLoading = true;
      const params = {
        sceneId: this.curRow?.id || "",
        questionId: questionsId,
        nextQuestionId: submitType === 4 ? "" : nextQuestionId,
      };
      this.$emit("onQuestionSave", { answerList, submitType, params });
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
    handleShowAnswer(question) {
      this.showAnswerQuestion = question;
      this.visibleAnswer = !this.visibleAnswer;
    },
    handleVisibleAnswer() {
      this.visibleAnswer = false;
    },
  },
  created() {
    this.curRow = this.infos?.sceneList?.[0] || {};
  },
  mounted() {
    this.setFirstHight();
  },
};
</script>

<style lang="scss" scoped>
.examInfo {
  .tableCon {
    margin: 0px 0 24px;
  }
  .cardStyle {
    background: #4fc1b0;
  }
  padding-top: 36px;
  padding-left: 16px;

  .editorCon {
    border: 1px solid #4fc1b0;
    border-top: none;

    .editor {
      border: none !important;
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
      width: 380px;

      ::v-deep .el-radio-group {
        width: 90%;
        .el-radio {
          display: flex;
          align-items: center;
          width: 100%;
          line-height: 28px;
          margin-bottom: 8px;

          .el-radio__label {
            flex: 1;
          }
          .questionwrapper {
            display: inline-block;
            display: flex;
            justify-content: space-between;
            .isRed {
              color: red;
            }
            .isGreen {
              color: #4fc1b0;
            }
          }
        }
      }
      ::v-deep .el-radio {
        background-color: #f2f2f2b9;
        padding: 0 16px;
        &.is-checked {
          background-color: #eefbfb;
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

  .btns {
    margin-top: 16px;
    text-align: right;

    ::v-deep.el-button + .el-button,
    .el-checkbox.is-bordered + .el-checkbox.is-bordered {
      margin: 10px;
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
