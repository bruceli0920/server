<template>
  <div>
    <el-steps :active="curStep" align-center>
      <el-step finish-status="success" class="step_item_right">
        <!-- :class="roleId == 1 ? 'step_item_right' : ''" -->
        ><template v-slot:title>
          <!-- <el-popover
              :key="0"
              placement="top"
              width="160"
              v-model="nodePopVisible"
            >
              <p>这是一段内容这是一段内容确定删除吗？</p>
              <span slot="reference" @click="handleStart">开始</span>
            </el-popover> -->

          <span @click="handleStart">开始</span>
        </template></el-step>

      <el-step
        v-for="(step, idx) in steps"
        :key="step.nodeCode"
        :title="step.nodeName"
        icon="el-icon-check"
        :class="step.nodeCode <= curStep ? 'step_item_right' : ''"
      ><template v-slot:icon>
        <!-- :class="
            step.hasRight && step.nodeCode <= curStep ? 'step_item_right' : ''
          " -->
        <!-- <el-popover
              :key="step.nodeCode"
              placement="top"
              width="160"
              v-model="nodePopVisible"
            >
              <p>这是一段内容这是一段内容确定删除吗？</p>
              <i
                slot="reference"
                class="el-icon-check"
                @click="handleClick(step.hasRight, step.nodeCode)"
              ></i>
            </el-popover> -->

        <i
          class="el-icon-check"
          @click="
            step.nodeCode <= curStep
              ? handleClick(step.hasRight, step)
              : () => {}
          "
        /> </template></el-step>

      <!-- @click="
                step.hasRight && step.nodeCode <= curStep
                  ? handleClick(step.hasRight, step)
                  : () => {}
              " -->
      <!-- :class="roleId == 1 && curStep == 10 ? 'step_item_right' : ''"> -->
      <el-step
        :class="{
          step_item_right: curStep == 10,
          isFnish: status == 2,
        }"
      ><template v-slot:title>
        <!-- step_item_right: roleId == 1 && curStep == 10, -->
        <span @click="handleEnd">结束</span>
      </template></el-step>
      <!-- <el-step class="noneStyle"> ></el-step> -->
    </el-steps>
    <el-dialog
      :title="popTitle"
      :visible="nodePopVisible"
      width="40%"
      center=""
      @close="nodePopVisible = false"
    >
      <div v-if="textType == 'text'" class="popCon">
        <div v-if="popCode !== 1" class="popConinner">
          <div>
            {{ popLabel }}
          </div>
          <span class="text">{{ popText }}</span>

          <el-button
            v-if="clickStep.nodeStatus !== 2"
            type="primary"
            :disabled="!nodeHandleRight"
            @click="handleConfirm"
          >请确认</el-button>
          <el-tag v-else type="success"> 已确认</el-tag>
        </div>

        <div v-else>
          <div class="popConinner">
            <div>
              {{ popLabel[0] }}
            </div>
            <span class="text">{{ popText[0] }}</span>

            <el-button
              v-if="curCodeStatus == 0"
              type="primary"
              :disabled="!nodeHandleRight"
              @click="handleFirstConfirm"
            >请确认</el-button>
            <el-tag v-if="curCodeStatus !== 0" type="success"> 已确认</el-tag>
          </div>
          <div class="popConinner">
            <div>
              {{ popLabel[1] }}
            </div>
            <span class="text">{{ popText[1] }}</span>

            <!-- clickStep.nodeCode -->
            <el-button
              v-if="curCodeStatus !== 2"
              type="primary"
              :disabled="
                roleId !== 4 || !nodeHandleRight || curCodeStatus !== 1
              "
              @click="handleConfirm"
            >请确认</el-button>
            <el-tag v-else type="success"> 已确认</el-tag>
          </div>
        </div>
      </div>

      <div v-if="textType == 'input'" class="popConIn">
        <div class="textwrap">
          {{ popLabel }}
          <div class="text">{{ popText }}</div>
        </div>
        <div class="textwrap">
          <span>ID：</span><el-input
            v-model="inputval"
            width="60px"
            oninput="value=value.replace(/[^\d]/g,'')"
            placeholder="请输入ID"
            :disabled="!nodeHandleRight || clickStep.nodeStatus == 2"
          />

          <el-button
            v-if="clickStep.nodeStatus !== 2"
            type="primary"
            :disabled="!nodeHandleRight"
            @click="handleConfirm"
          >请确认</el-button>
          <el-tag v-else type="success"> 已确认</el-tag>
          <!-- <el-button disabled type="primary">已确认</el-button> -->
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Message } from 'element-ui'
import { popInfos, popInfos2, progressStatus } from './data.js'

export default {
  name: 'StepProgress',
  components: {},
  props: {
    stepList: {
      type: Array,
      default: () => []
    },
    // 调度状态：0-未开始；1-进行中；2-已完成;3-暂停
    status: {
      type: Number,
      default: 0
    },
    roleId: {
      type: Number,
      default: null
    },
    stepsId: Number,
    thirdDrillId: Number || String,
    rightList: { type: Array, default: () => [] },
    platform: Number
  },
  data() {
    return {
      popInfos,
      popInfos2,
      steps: [...this.stepList],
      nodePopVisible: false,
      nodeHandleRight: false,
      clickStep: {},
      popTitle: '',
      popCode: '',
      textType: '',
      curStep: 0,
      inputval: '',
      curCodeStatus: 0
    }
  },
  computed: {
    popLabel() {
      if (this.popCode == 1) {
        const popLabelArray = [
            this.popInfos2[this.platform]?.[this.popCode]?.label,
            this.popInfos2[this.platform]?.[this.popCode]?.label2
        ]
        return popLabelArray
        // return this.popInfos2[this.platform]?.[this.popCode]?.label2;
      } else {
        return this.popInfos2[this.platform]?.[this.popCode]?.label
      }
    },
    popText() {
      if (this.popCode == 1) {
        const popTextArray = [
            this.popInfos2[this.platform]?.[this.popCode]?.text,
            this.popInfos2[this.platform]?.[this.popCode]?.text2
        ]
        return popTextArray
        // return this.popInfos2[this.platform]?.[this.popCode]?.text2;
      } else if (this.popCode == 4) {
        const text =
            this.popInfos2[this.platform]?.[this.popCode]?.text +
            `${this.thirdDrillId},
            ` +
            this.popInfos2[this.platform]?.[this.popCode]?.text1
        return text
      } else {
        return this.popInfos2[this.platform]?.[this.popCode]?.text
      }
    }
  },
  watch: {
    rightList: {
      handler(nVal) {
        if (nVal && nVal.length) {
          const _steps = this.steps
          const nSteps = _steps.map((v) => {
            if (nVal.includes(v.nodeCode)) {
              return { ...v, hasRight: true }
            } else {
              return { ...v, hasRight: false }
            }
          })
          // console.log(nSteps);

          this.steps = nSteps
        }
      },
      immediate: true
    },

    stepList: {
      handler(nVal) {
        if (nVal && nVal.length) {
          // console.log(nVal);
          const nSteps = nVal.map((v) => {
            if (this.rightList.includes(v.nodeCode)) {
              return { ...v, hasRight: true }
            } else {
              return { ...v, hasRight: false }
            }
          })
          console.log('0000', nSteps, this.clickStep)
          const curClickNode = nSteps?.filter(
            (v) => v.nodeCode == this.clickStep.nodeCode
          )
          // console.log("nSteps", curClickNode);

          this.curCodeStatus = curClickNode?.[0]?.nodeStatus
          console.log('kkkkk', this.curCodeStatus)

          this.steps = nSteps
          if (this.status == 0) {
            this.curStep = 0
            return
          } else if (this.status == 2) {
            // 加个结束的类名
            this.curStep = 10
          } else {
            // 0-未开始；1-进行中；2-已完成

            nSteps.map((v, idx) => {
              // console.log(v);
              if (idx == 0) {
                if (
                  (v.nodeStatus == this.stepList[idx + 1].nodeStatus &&
                      this.stepList[idx + 1].nodeStatus == 0) ||
                    (v.nodeStatus !== this.stepList[idx + 1].nodeStatus &&
                      v.nodeStatus == 1 &&
                      this.stepList[idx + 1].nodeStatus == 0)
                ) {
                  this.curStep = v.nodeCode
                  return
                }
                return
              } else if (idx == this.stepList.length - 1) {
                // console.log(2);
                if (
                  v.nodeStatus !== this.stepList[idx - 1].nodeStatus &&
                    (v.nodeStatus == 0 || v.nodeStatus == 1) &&
                    this.stepList[idx - 1].nodeStatus == 2
                ) {
                  this.curStep = v.nodeCode
                  return
                } else if (
                  v.nodeStatus == this.stepList[idx - 1].nodeStatus &&
                    v.nodeStatus == 2
                ) {
                  this.curStep = v.nodeCode + 1
                  return
                }
                return
              } else {
                if (
                  this.stepList[idx - 1].nodeStatus == 2 &&
                    this.stepList[idx + 1].nodeStatus == 0
                ) {
                  this.curStep = v.nodeCode
                  return
                }
                return
              }
            })
            return
          }
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.initData()
  },
  beforeDestroy() {
    if (this.setIntervalNum) {
      clearInterval(this.setIntervalNum)
    }
  },
  methods: {
    initData() {},
    handleStart() {
      // console.log(this.roleId);
      if (this.roleId == 1) {
        this.nodeHandleRight = true
      } else {
        this.nodeHandleRight = false
      }

      this.nodePopVisible = true
      this.textType = this.popInfos[0].type
      this.popTitle = '开始'
      this.popCode = 0
      this.clickStep = { nodeCode: 0, nodeStatus: this.status == 0 ? 0 : 2 }
    },

    handleEnd() {
      // console.log(11);

      if (this.roleId == 1) {
        this.nodeHandleRight = true
      } else {
        this.nodeHandleRight = false
      }

      this.nodePopVisible = true
      this.textType = this.popInfos[0].type
      this.popTitle = '结束'
      this.popCode = 10
      this.clickStep = { nodeCode: 10, nodeStatus: this.status == 2 ? 2 : 0 }
    },
    handleClick(hasRight, step) {
      console.log('step', step)
      console.log('hasRight', hasRight)
      this.nodeHandleRight = hasRight
      this.nodePopVisible = true
      if (this.inputval) {
        this.inputval = ''
      }
      this.textType = this.popInfos[step.nodeCode].type
      // console.log(this.textType);
      const name = this.steps?.filter((v) => v.nodeCode === step.nodeCode)?.[0]
        ?.nodeName
        // console.log(name);
      this.popTitle = name
      this.popCode = step.nodeCode
      // console.log(step);
      this.clickStep = step

      console.log('ppp0000', this.steps, this.clickStep)
      const curClickNode = this.steps?.filter(
        (v) => v.nodeCode == this.clickStep.nodeCode
      )
      // console.log("nSteps", curClickNode);

      this.curCodeStatus = curClickNode?.[0]?.nodeStatus
      console.log('pppkkkkk', this.curCodeStatus)
    },
    handleFirstConfirm() {
      const popCode = this.popCode
      const obg = {
        0: { id: 0, statusKey: '', status: 1 },
        1: { id: 0, statusKey: 'preInspectionStatus', status: 2 },
        2: { id: 0, statusKey: 'prepareInjectionStatus', status: 2 },
        3: { id: 0, statusKey: 'injectionEndStatus', status: 2 },
        4: { id: 0, statusKey: 'startExamConfigStatus', status: 2 },
        5: { id: 0, statusKey: 'endExamConfigStatus', status: 2 },
        6: { id: 0, statusKey: 'examineeAdmissionStatus', status: 2 },
        7: { id: 0, statusKey: 'examineeGooutStatus', status: 2 },
        8: { id: 0, statusKey: 'examRecoveryCheckStatus', status: 2 },
        9: { id: 0, statusKey: 'completeInjectionStatus', status: 2 },
        10: { id: 0, statusKey: '', status: 2 }
      }

      const params = {
        id: this.stepsId,
        [obg?.[popCode]?.statusKey]: 1
      }

      this.$emit('changebtnstatus', params)
      this.nodePopVisible = false
    },
    handleConfirm() {
      const popCode = this.popCode
      if (popCode == 3) {
        if (!this.inputval) {
          Message.warning('请先输入ID')
        }
      }
      const obg = {
        0: { id: 0, statusKey: '', status: 1 },
        1: { id: 0, statusKey: 'preInspectionStatus', status: 2 },
        2: { id: 0, statusKey: 'prepareInjectionStatus', status: 2 },
        3: { id: 0, statusKey: 'injectionEndStatus', status: 2 },
        4: { id: 0, statusKey: 'startExamConfigStatus', status: 2 },
        5: { id: 0, statusKey: 'endExamConfigStatus', status: 2 },
        6: { id: 0, statusKey: 'examineeAdmissionStatus', status: 2 },
        7: { id: 0, statusKey: 'examineeGooutStatus', status: 2 },
        8: { id: 0, statusKey: 'examRecoveryCheckStatus', status: 2 },
        9: { id: 0, statusKey: 'completeInjectionStatus', status: 2 },
        10: { id: 0, statusKey: '', status: 2 }
      }

      // 调度状态status：0-未开始；1-进行中；2-已完成；3-暂停
      // 前置检查按钮状态：0-未开始；1-进行中；2-已完成

      // console.log(popCode);
      const params =
          popCode == 0 || popCode == 10
            ? {
              id: this.stepsId,
              status: obg?.[popCode]?.status
            }
            : popCode == 3 || popCode == 4
              ? {
                id: this.stepsId,
                [obg?.[popCode]?.statusKey]: 2,
                thirdDrillId: this.inputval
              }
              : {
                id: this.stepsId,
                [obg?.[popCode]?.statusKey]: 2
              }

      this.$emit('changebtnstatus', params)
      if (popCode == 10) {
        this.curStep = 10
      }
      this.nodePopVisible = false
    }
  }
}
</script>

  <style lang="scss" scoped>
  $border-color: #3a676a;
  $line-color: #35545a;
  $bg-color: #357373;
  $active-color: #5ef1e0;

  ::v-deep .el-steps {
    .el-step {
      padding-top: 64px;
      position: relative;
      min-width: 100px;
      &:nth-child(2n) {
        .el-step__main {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 100%;
        }
      }
      .el-step__icon {
        border-radius: 50%;
        width: 42px;
        height: 42px;
        border: 3px solid $border-color;
        background: #2e3842;
        top: -9px;
        // cursor: pointer;
      }
      .el-icon-check {
        font-size: 22px;
        color: $border-color;
        font-weight: 700;
      }

      .el-step__head {
        .el-step__line {
          height: 12px;
          top: 6px;
          background: $line-color;
          // border: none;
          .el-step__line-inner {
            border: none;
          }
        }
      }

      &:first-child,
      &:last-child {
        .el-step__main {
          position: absolute;
          left: 50%;
          top: 58px;
          z-index: 9;
          transform: translateX(-50%);
        }

        .el-step__head {
          .el-step__icon {
            background: $bg-color;
            width: 52px;
            height: 52px;
            top: -12px;
          }
          .el-step__icon-inner {
            display: none;
          }
          .el-step__line {
            height: 12px;
            top: 6px;
            background: $line-color;
            // border: none;
            .el-step__line-inner {
              border: none;
            }
          }
        }

        //finished

        .el-step__head.is-finish {
          .el-step__line {
            // color: $active-color;
            background: $active-color;
          }
          .el-step__icon {
            color: $active-color;
          }
          .el-step__icon {
            background: $active-color;
          }
        }

        .el-step__main {
          .el-step__title.is-finish {
            color: $line-color;
          }
        }
      }
    }

    .el-step.step_item_right {
      // .el-step__title {
      //   color: red;
      // }

      .el-step__title {
        cursor: pointer;
      }

      .el-step__icon {
        cursor: pointer;
      }
    }

    .el-step {
      .el-step__head.is-finish {
        .el-step__line {
          background: $active-color;
        }
        .el-step__icon {
          border: 3px solid $active-color;
        }
        .el-icon-check {
          font-size: 22px;
          color: #b3e7e0;
          font-weight: 700;
        }
      }

      .el-step__head.is-process {
        .el-step__icon {
          animation: twinkle 1s infinite alternate;
        }
        .el-icon-check {
          animation: twinkleColor 1s infinite alternate;
        }
      }

      .el-step__main {
        .el-step__title.is-finish {
          color: $active-color;
          font-weight: 700;
        }

        .el-step__title.is-process {
          animation: twinkleColorTitle 1s infinite alternate;
          font-weight: 400px;
        }
      }
    }

    .el-step.isFnish {
      .el-step__head {
        .el-step__line {
          background: $active-color;
        }
        .el-step__icon {
          border: 3px solid $active-color;
          background: $bg-color;
          background: $active-color;
        }
        .el-icon-check {
          font-size: 22px;
          color: #b3e7e0;
          font-weight: 700;
        }
      }

      .el-step__head.is-process {
        .el-step__icon {
          animation: none;
        }
        .el-icon-check {
          animation: none;
        }
      }

      .el-step__main {
        .el-step__title.is-finish {
          color: $active-color;
          color: $line-color;
        }

        .el-step__title.is-process {
          animation: none;
          font-weight: 400px;
        }
      }
    }
  }

  .confirmBtn {
  }

  @keyframes twinkle {
    0% {
      border: 3px solid $border-color;
    }
    100% {
      border: 3px solid $active-color;
    }
  }

  @keyframes twinkleColor {
    0% {
      color: $border-color;
    }
    100% {
      color: #b3e7e0;
    }
  }

  @keyframes twinkleColorTitle {
    0% {
      color: $border-color;
    }
    100% {
      color: $active-color;
    }
  }

  .popCon {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;

    .popConinner {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: center;
      &:last-child {
        margin-top: 10px;
      }
    }
    .text {
      padding-right: 20px;
    }
  }

  ::v-deep .el-dialog__body {
    color: #fff;
  }

  .popConIn {
    .textwrap {
      margin-bottom: 18px;
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      align-items: center;
      ::v-deep .el-input {
        width: 180px;
        margin-right: 20px;
      }
    }
  }
  </style>
