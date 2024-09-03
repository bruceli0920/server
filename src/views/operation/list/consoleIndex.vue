<template>
  <div class="console-panel">
    <div v-if="flag">
      <div class="back">
        <span class="el-icon-back" @click="handleBack">返回</span>
      </div>
      <div class="steps">
        <el-steps :active="activeIndex" align-center>
          <el-step title="开始实验"></el-step>
          <el-step title="进入实操台"></el-step>
          <el-step title="操作并记录"></el-step>
          <el-step title="结束完成"></el-step>
        </el-steps>
      </div>
      <div style="margin: 0px 0px 30px 20px">
        <div class="text">实验名称：{{ itemDetail.name }}</div>
        <div class="text">实验简介：{{ itemDetail.introduction }}</div>
        <div class="text">实验环境：{{ itemDetail.operationType }}</div>
        <div class="text">
          实验时间：{{ itemDetail.beginTime }} - {{ itemDetail.endTime }}
        </div>
      </div>
      <div class="footer">
        <div><img src="~@/assets/image/User.png" alt /> 28.5w</div>
        <div>
          <img src="~@/assets/image/clock.png" alt />
          1:30 h
        </div>
        <div>
          <el-button class="button-append" type="primary" @click="goPlatform" v-if="!isActive"
            >开始实验</el-button
          >
          <el-button class="button-append" type="primary" v-else>已完成实验</el-button>
        </div>
      </div>
    </div>
    <live-platform
      v-else
      @changeFlag="changeFlag"
      :itemDetail="itemDetail"
    ></live-platform>
  </div>
</template>

<script>
import livePlatform from "./livePlatform.vue";

export default {
  components: { livePlatform },
  props: ["itemDetail"],
  data() {
    return {
      activeIndex: 1,
      isActive: false,
      flag: true,
    };
  },
  mounted() {},
  methods: {
    changeFlag() {
      this.flag = !this.flag;
    },
    handleBack(val) {
      this.isActive = val;
      this.$emit("changeFlag");
    },
    goPlatform() {
      this.flag = false;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.console-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: scroll;
  margin: 0 20px;
  background: #fff;
  padding: 0px 10px 20px 10px;
  ::v-deep .el-step__icon {
    width: 56px;
    height: 56px;
  }
  ::v-deep .el-step.is-horizontal .el-step__line {
    height: 2px;
    top: 28px;
  }
  ::v-deep .el-step__icon-inner {
    font-size: 20px;
  }
  .steps {
    margin: 30px 0px 50px 0px;
  }
  .text {
    font-size: 16px;
    font-family: PingFangSC, PingFang SC;
    font-weight: 500;
    color: #333333;
    line-height: 22px;
    margin-bottom: 24px;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    > div {
      width: calc((100% - 30px) / 3);
      height: 80px;
      background: #fbfbfb;
      border-radius: 2px;
      text-align: center;
      line-height: 80px;
      img {
        width: 22px;
        height: 22px;
        vertical-align: middle;
      }
    }
  }
  .back {
    height: 60px;
    line-height: 60px;
    cursor: pointer;
    color: $brandColor;
    span {
      // margin-right: 2px;
    }
  }
}
</style>