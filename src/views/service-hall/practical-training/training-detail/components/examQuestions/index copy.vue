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
        <el-table-column prop="describes" type="expand">
          <template slot-scope="props">
            <div class="describes">
              <span>场景描述：</span>{{ props.row.describes }}
              <!-- <el-table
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
              </el-table> -->

              <!-- <el-table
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
              </el-table> -->
            </div>
          </template>
        </el-table-column>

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
                  @click="handleTogle(scope.row)"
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
        <el-radio-group v-model="radioValue">
          <el-radio
            v-for="(el, index) in questionsVos"
            :key="index"
            :label="el.questionsId"
            >题目{{ index + 1 }}</el-radio
          >
          <!-- <el-radio :label="6">备选项</el-radio>
          <el-radio :label="9">备选项</el-radio> -->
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
          <!-- v-if="el.questionsId==" -->

          <!-- v-for="(el, index) in questionsVos" -->
          <el-form-item
            :key="radioValue"
            label=""
            :disabled="disabledExam"
            :prop="`answer${radioValue}`"
          >
            <div class="innercon">
              <div class="left">
                {{ `${index + 1}. ` }}
                <!-- <span class="cuber"></span> -->
                <span>{{ el.title }}</span>
              </div>

              <div class="right">
                <el-button
                  type="primary"
                  :key="index"
                  @click="onQuestionSave(el)"
                  >保存</el-button
                >
              </div>
            </div>
            <div class="editorCon">
              <EditorVue
                ref="editorVue"
                class="editor"
                v-model="ruleForm[`answer${el.questionsId}`]"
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
        >上一个实验场景</el-button
      >
      <el-button
        type="primary"
        @click="goNext"
        :loading="nextLoading"
        :disabled="nextDisabled"
        >下一个实验场景</el-button
      >
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import EditorVue from "@/views/operation/list/editor.vue";
import { tableFileds } from "./data.js";

export default {
  name: "",
  components: { CardTitle, EditorVue },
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
    };
  },
  computed: {
    questionsVos() {
      const id = this.curRow.id;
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
      const curquertion = this.questionsVos.map((v, index) => {
        if (v.questionsId == this.radioValue) {
          return {
            index: index,
            ...v,
          };
        }
      });
      return curquertion?.[0];
    },
    sceneList() {
      return this.infos.sceneList || [];
    },

    upDisabled() {
      const firstId = this.sceneList?.[0].id;
      return this.curRow.id == firstId;
    },
    nextDisabled() {
      const lastId = this.infos.sceneList[this.infos.sceneList?.length - 1].id;
      return this.curRow.id == lastId;
    },
  },

  watch: {
    infos: {
      handler(nval) {
        this.answerDatas =
          nval?.sceneList?.map((v) => v.questionsVos)?.flat() || [];
        if (!this.curRow) {
          this.curRow = nval?.sceneList?.[0];
          this.expandRowkeys = [nval?.sceneList?.[0].id];
          this.radioValue = nval?.sceneList?.[0].questionsVos[0].questionsId;

          this.$nextTick(() => {
            this.$refs.table.setCurrentRow(nval?.sceneList?.[0]);
          });

          // this.$refs.table.setCurrentRow(this.infos.sceneList[0]);
          // this.curRow = this.infos.sceneList[0];
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    addRowIndex({ row, rowIndex }) {
      row.index = rowIndex;
    },
    handleRowClick(row, column, event) {
      this.curRow = row;
      this.expandRowkeys = [row.id];
      // this.radio=
    },
    handleTogle(row) {
      const _curRow = this.curRow;
      this.curRow = row;
      this.expandRowkeys = [row.id];

      if (this.infos?.userTopicVo?.status == 2) {
        const datas = this.composeFormDatas();
        this.$emit("toggleScene", datas);
      }
    },

    handleAnawers() {},
    goBefore() {
      // this.upLoading = true;
      let upRow;

      this.infos.sceneList?.map((v, index) => {
        const _curRow = this.curRow;
        if (v.id == _curRow.id && index != 0) {
          const idx = index - 1;
          const item = this.infos.sceneList[idx];
          upRow = item;
        }
      });
      if (this.infos.userTopicVo?.status == 2) {
        const datas = this.composeFormDatas();
        this.$emit("toggleScene", datas);
      }

      this.curRow = upRow;
      this.$refs.table?.setCurrentRow(upRow);
      // setTimeout(() => {
      //   this.upLoading = false;
      // });
    },
    goNext() {
      // this.nextLoading = true;
      let nextRow;
      this.infos.sceneList?.map((v, index) => {
        const _curRow = this.curRow;
        // console.log(v.id == _curRow.id);
        if (v.id == _curRow.id && index != this.infos.sceneList.lenghth - 1) {
          const idx = index + 1;
          const item = this.infos.sceneList[idx];
          nextRow = item;
          // console.log(index, idx, item);
        }
      });

      // console.log("nextRow", nextRow);

      if (this.infos.userTopicVo?.status == 2) {
        const datas = this.composeFormDatas();
        this.$emit("toggleScene", datas);
      }

      this.curRow = nextRow;
      this.expandRowkeys = [nextRow.id];
      this.$refs.table?.setCurrentRow(nextRow);

      // setTimeout(() => {
      //   this.nextLoading = false;
      // });
    },
    setFirstHight() {
      this.sceneList.forEach((item) => {
        this.$refs.table?.setCurrentRow(this.infos.sceneList[0]);
        this.curRow = this.infos.sceneList[0];
        this.expandRowkeys = [this.infos.sceneList[0].id];
      });
    },

    //切换场景保存组装数据
    //  answerDatas:[{...,answerlist:[]},{}]
    composeFormDatas() {
      const datas = this.answerDatas?.map((ele) => {
        return { ...ele, answer: this.ruleForm[`answer${ele.questionsId}`] };
      });

      this.answerDatas = datas;
      // console.log(datas);
      return datas;
    },

    onQuestionSave(qs) {
      // console.log("qs", qs, this.ruleForm);
      //当前题目答案
      const answerList = {
        questionId: qs.questionsId,
        answer: this.ruleForm[`answer${qs.questionsId}`] || "",
      };
      //所有题目答案
      this.answerDatas = this.answerDatas?.map((ele) => {
        if (ele.questionsId == qs.questionsId) {
          return { ...ele, answer: this.ruleForm[`answer${ele.questionsId}`] };
        }
        return ele;
      });
      this.soloSaveLoading = true;
      this.$emit("onQuestionSave", answerList);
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
    display: flex;
    padding: 12px 20px;
    border: 1px solid #4fc1b0;

    font-size: 14px;
    font-weight: 600;
    color: #606266;
    align-items: flex-start;
    align-items: center;
    .left {
      width: calc(100% - 80px);
    }
    .right {
      padding: 12px;
      width: 88px;
    }
    .cuber {
      display: block;
      width: 8px;
      height: 8px;
      background: #4fc1b0;
      margin-right: 6px;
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

    .radios {
      width: 250px;
      ::v-deep .el-radio-group {
        width: 90%;
        label {
          width: 100%;
          line-height: 28px;
          margin-bottom: 8px;
        }
      }
    }

    .questions {
      flex: 1;
    }
  }

  .btns {
    margin-top: 16px;
    text-align: right;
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
</style>
