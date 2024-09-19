<template>
  <div>
    <el-steps :active="1" align-center>
      <el-step title="开始"></el-step>
      <el-step class="step_item" icon="el-icon-check" title="步骤1"></el-step>
      <el-step title="步骤2" icon="el-icon-check"></el-step>
      <el-step title="步骤3" icon="el-icon-check"></el-step>
      <el-step title="步骤4" icon="el-icon-check"></el-step>
      <el-step title="结束"></el-step>
    </el-steps>
  </div>
</template>

<script>
import { queryUserCourtDetail } from "@/api/task";
import LineChart from "@/components/line-chart";
import dayjs from "dayjs";
import _ from "lodash";

export default {
  name: "StepProgress",
  components: { LineChart },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      dialogVisible: false,
      detailList: [
        // { key: 'baseInfo', data: {}},
        // { key: 'sceneInfo', data: {}},
        // { key: 'faultInfo', data: {}},
      ],
      detailInfo: {},
    };
  },
  computed: {
    // rightInfoLength() {
    //   return this.detailList.length;
    // },
  },
  watch: {
    // value: {
    //   handler(nVal) {
    //     this.dialogVisible = nVal;
    //   },
    //   immediate: true,
    // },
  },
  mounted() {
    this.initData();
  },
  beforeDestroy() {
    if (this.setIntervalNum) {
      clearInterval(this.setIntervalNum);
    }
  },
  methods: {
    initData() {},
  },
};
</script>

<style lang="scss" scoped>
$border-color: #09b28e;
$line-color: #35545a;
::v-deep .el-steps {
  .el-step {
    padding-top: 64px;
    position: relative;
    &:nth-child(2n) {
      .el-step__main {
        position: absolute;
        left: 50%;
        top: 0;
        transform: translateX(-50%);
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
    .el-step__icon {
      border-radius: 50%;
      width: 48px;
      height: 48px;
      border: 2px solid $border-color;
      background: #2e3842;
      top: -12px;
    }
  }

  .el-step.step_item {
    .el-step__title {
      color: red;
    }
  }

  .el-step__head.is-process{
    color: red;
  }
}
</style>
