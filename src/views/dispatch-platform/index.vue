<template>
  <div class="container">
    <div class="header">
      <div class="left">实训云演练调度平台</div>
      <div class="right">
        <div class="radios">
          <span>负责人：</span>
          <el-radio-group v-model="radioValue">
            <el-radio :label="1">备选项1</el-radio>
            <el-radio :label="2">备选项2</el-radio>
            <el-radio :label="3">备选项3</el-radio>
          </el-radio-group>
        </div>
        <div class="curTime">
          <span>当前时间：</span><span class="time">{{ currentime }}</span>
        </div>
      </div>
    </div>
    <div class="content">
      <div class="leftWrapper">
        <div class="btn">
          <el-button type="primary" @click="handlePop">人员列表</el-button>
        </div>
        <div class="flowwrapper">
          <div class="flowchart">
            <div class="titlewrapper">
              <div class="left">
                <span class="status">状态：进行中</span>
                <span class="plat">
                  <span class="platlabel"> 云平台：</span>
                  <span class="platname">华为云</span>
                </span>
              </div>
              <div class="right">
                开始时间：<span class="timeItem">09月14日 09:07:30</span
                >预计结束时间：<span class="timeItem">09月14日 09:07:30</span>
                实际结束时间：<span>09月14日 09:07:30</span>
              </div>
            </div>
            <div class="stepswrapper"><Steps></Steps></div>
          </div>
          <div class="flowchart">
            <div class="titlewrapper">
              <div class="left">
                <span class="status">状态：进行中</span>
                <span class="plat">
                  <span class="platlabel"> 云平台：</span>
                  <span class="platname">华为云</span>
                </span>
              </div>
              <div class="right">
                开始时间：<span class="timeItem">09月14日 09:07:30</span
                >预计结束时间：<span class="timeItem">09月14日 09:07:30</span>
                实际结束时间：<span>09月14日 09:07:30</span>
              </div>
            </div>
            <div class="stepswrapper"><Steps></Steps></div>
          </div>
          <div class="flowchart">
            <div class="titlewrapper">
              <div class="left">
                <span class="status">状态：进行中</span>
                <span class="plat">
                  <span class="platlabel"> 云平台：</span>
                  <span class="platname">华为云</span>
                </span>
              </div>
              <div class="right">
                开始时间：<span class="timeItem">09月14日 09:07:30</span
                >预计结束时间：<span class="timeItem">09月14日 09:07:30</span>
                实际结束时间：<span>09月14日 09:07:30</span>
              </div>
            </div>
            <div class="stepswrapper"><Steps></Steps></div>
          </div>
        </div>
      </div>
      <div class="rightWrapper">
        <div class="title">保障人员</div>
        <div class="members">
          <div class="item">
            <div class="label">阿里：</div>
            <div class="valueWrap">
              <div class="valueItem">
                <div class="cuber"></div>
                <div class="name">张三</div>
                <div class="phone">15195761164</div>
              </div>
            </div>
          </div>
          <div class="item">
            <div class="label">华为调度：</div>
            <div class="valueWrap">
              <div class="valueItem">
                <div class="cuber"></div>
                <div class="name">张三</div>
                <div class="phone">15195761164</div>
              </div>
            </div>
          </div>
          <div class="item">
            <div class="label">华为调度：</div>
            <div class="valueWrap">
              <div class="valueItem">
                <div class="cuber"></div>
                <div class="name">张三</div>
                <div class="phone">15195761164</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog
      title="请选择人员"
      :visible.sync="dialogVisible"
      width="40%"
      :before-close="handleClose"
    >
      <span>
        <el-checkbox-group v-model="checkList">
          <el-checkbox label="复选框 A"></el-checkbox>
          <el-checkbox label="复选框 B"></el-checkbox>
          <el-checkbox label="复选框 C"></el-checkbox>
          <el-checkbox label="禁用" disabled></el-checkbox>
          <el-checkbox
            label="选中且禁用"
            disabled
          ></el-checkbox> </el-checkbox-group
      ></span>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogVisible = false"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Steps from "@/views/components/step-progress";
import dayjs from "dayjs";
const weekList = [
  "星期日",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六",
];
export default {
  name: "platform",
  components: { Steps },
  data() {
    return {
      currentime: "--",
      currentTimer: null,
      radioValue: 2,
      dialogVisible: false,
      checkList: ["选中且禁用", "复选框 A"],
      //
    };
  },
  watch: {},
  mounted() {
    this.setScaleScreen();
    window.addEventListener("resize", this.setScaleScreen);
    this.initData();
  },
  beforeDestroy() {
    this.resetScaleScreen();
    // 清除定时任务
    if (this.currentTimer) clearInterval(this.currentTimer);
  },
  methods: {
    setScaleScreen() {
      // this.scaleScreen();
    },
    setCurrentTime() {
      this.currentTimer = setInterval(() => {
        this.currentime =
          dayjs().format("YYYY-MM-DD") + `  ` + dayjs().format("HH:mm:ss");
      }, 1000);
    },
    initData() {
      this.setCurrentTime();
      // const trainingId = this.$route?.query?.trainingId || "19";
      // getCourtTopics({ trainingId }).then((res) => {
      //   this.topicList = res.data || [];
      //   // this.topicId = [res.data[0].id] // 默认查询的课题
      //   this.getTableList();
      // });
    },
    handlePop() {
      this.dialogVisible = true;
    },

    // 重置屏幕放缩比例
    resetScaleScreen() {
      window.removeEventListener("resize", this.setScaleScreen);
      resetScaleScreen();
    },
  },
};
</script>

<style lang="scss" scoped>
$background-color: #0f151f;
$background-main-color: #0f837a;
$border-color: #09b28e;
$border-bottom-color: #757576;
$steps-bg-color: #2b2d38;

.container {
  background: $background-color;
  width: 100vw;
  height: 100vh;
  color: #fffffe;
  .header {
    padding: 60px 40px 40px;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;
    .left {
      // width: 40%;
      font-size: 28px;
    }
    .right {
      font-size: 18px;
      display: flex;
      flex-wrap: nowrap;
      justify-content: space-between;
      .radios {
        margin-right: 20px;
      }
      .time {
        color: #09b28e;
      }
    }
  }

  .content {
    height: calc(100vh - 176px);
    padding: 0 20px 20px;
    display: flex;
    justify-content: space-between;
    position: relative;
    .leftWrapper {
      border: 1px solid $border-color;
      width: calc(100% - 20% - 20px);

      display: flex;
      flex-direction: column;
      .btn {
        padding: 40px 20px 30px;
      }

      .flowwrapper {
        padding: 0 20px 20px;
        overflow: auto;
      }
      .flowchart {
        background: $steps-bg-color;
        border: 1px solid $border-color;
        margin-bottom: 30px;
        &:last-child {
          margin-bottom: 0px;
        }
        .titlewrapper {
          display: flex;
          justify-content: space-between;
          padding: 16px 20px;
          font-size: 14px;
          border-bottom: 1px solid $border-bottom-color;
          .status {
            margin-right: 20px;
          }
          .platlabel {
            color: #d4d118;
          }

          .timeItem {
            padding-right: 12px;
          }
        }

        .stepswrapper {
          min-height: 180px;
          padding: 40px 0;
        }
      }
    }
    .rightWrapper {
      border: 1px solid $border-color;
      width: 20%;
      .title {
        padding: 16px 20px;
        font-size: 18px;
        border-bottom: 1px solid $border-bottom-color;
      }
      .members {
        padding: 20px;
        .item {
          padding: 12px 0;
          display: flex;
          flex-wrap: nowrap;
          align-items: flex-start;
          .label {
            text-align: right;
            width: 80px;
            // margin-right: 12px;
          }
          .valueWrap {
            .valueItem {
              display: flex;
              align-items: center;
              .cuber {
                display: block;
                width: 12px;
                height: 12px;
                background: #09b28e;
                margin-right: 8px;
              }
              .name {
                margin-right: 12px;
              }
            }
          }
        }
      }
    }
  }

  ::v-deep .el-dialog {
    border: 2px solid $border-color;
    background: $background-color;
    min-width: 880px;
    .el-dialog__title {
      color: #fff;
    }
    .el-dialog__header{
      border-bottom: 1px solid $border-bottom-color;
    }

    .el-checkbox {
      width: 28%;
      padding: 12px 0;
    }
    .el-checkbox__input {
      // height: 20px;
      // width: 20px;
      .el-checkbox__inner {
        width: 18px;
        height: 18px;
      }
      .el-checkbox__inner::after {
        height: 12px;
        width: 5px;
        top: 0px;
        left: 6px;
      }
    }
    .el-checkbox__label {
      font-size: 22px;
    }
  }
}

/* 设置滚动条的宽度 */
::-webkit-scrollbar {
  width: 4px; /* 滚动条宽度 */
}

/* 设置滚动条轨道的背景颜色 */
::-webkit-scrollbar-track {
  background-color: #0f151f;
}

/* 设置滚动条滑块的背景颜色 */
::-webkit-scrollbar-thumb {
  background-color: $border-color;
  border-radius: 50%;
}

/* 设置滚动条滑块悬停时的背景颜色 */
::-webkit-scrollbar-thumb:hover {
  background-color: $border-color;
}
</style>
