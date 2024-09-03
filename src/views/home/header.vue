<template>
  <div>
    <div class="home-header">
      <el-carousel class="carousel">
        <el-carousel-item v-for="(item, index) in photoList" :key="index">
          <img :src="item.image" alt=""  style="width:100%;height:100%"/>
        </el-carousel-item>
      </el-carousel>
      <div class="header-text">
        <div v-for="(item, index) in contentList" :key="index">
          <span @click="handleClick(index)">{{ item.content }}</span>
        </div>
      </div>
    </div>
    <!-- 详情弹框 -->
    <el-dialog
      title="通知公告"
      :visible.sync="centerDialogVisible"
      width="30%"
      :before-close="handleClose"
      top="35vh"
    >
      <span>第一次国网云实验比武</span>
      <div>{{ contentList[index].news }}</div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      centerDialogVisible: false,
      index: 0,
      contentList: [
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(1)。",
          news: "重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(2)。",
          news: "(2)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(3)。",
          news: "(3)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(4)。",
          news: "(4)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(5)。",
          news: "(5)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(6)。",
          news: "(6)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(7)。",
          news: "(7)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
        {
          content:
            " 尊敬的用户您好，云平台将于北京时间2023年12月27日开始公测(8)。",
          news: "(8)重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！重要通知！",
        },
      ],
      photoList: [
        {
          // image: require("@/assets/image/1.png"),
        },
        {
          // image: require("@/assets/image/2.png"),
        },
        {
          // image: require("@/assets/image/3.png"),
        },
      ],
    };
  },
  methods: {
    handleClick(val) {
      this.index = val;
      this.centerDialogVisible = !this.centerDialogVisible;
    },
    handleClose(done) {
      this.centerDialogVisible = !this.centerDialogVisible;
    },
  },
};
</script>

<style lang="scss" scoped>
.home-header {
  display: flex;
  // justify-content: space-between;
  .carousel {
    flex: 1;
  }
  .header-text {
    width: 35%;
    max-height: 450px;
    overflow-y: scroll;
    > div {
      height: 50px;
      line-height: 50px;
      background: #e7fbf7;
      padding-left: 20px;
      margin-bottom: 15px;
      font-size: 14px;
      font-family: PingFangSC, PingFang SC;
      font-weight: 400;
      color: #09b28e;
    }
  }

  .el-carousel__item h3 {
    color: #475669;
    font-size: 14px;
    opacity: 0.75;
    line-height: 150px;
    margin: 0;
  }
  .el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
  }

  .el-carousel__item:nth-child(2n + 1) {
    background-color: #d3dce6;
  }
  ::v-deep .el-carousel__indicator--horizontal .el-carousel__button {
    width: 10px;
    height: 10px;
    background: transparent;
    border: 1px solid #ffffff;
    border-radius: 50%;
    opacity: 0.5;
  }
  ::v-deep .el-carousel__indicator--horizontal.is-active .el-carousel__button {
    width: 10px;
    height: 10px;
    background: #ffffff;
    border-radius: 50%;
    opacity: 1;
  }
  ::v-deep .el-carousel__container {
    height: 450px;
  }
}
::v-deep .el-dialog__header {
  text-align: left !important;
}
::v-deep .el-dialog__body {
  text-align: center;
  span {
    margin: 10px 0;
  }
  div {
    margin: 10px 0;
  }
}
::v-deep .el-dialog {
  min-height: 350px;
  .el-dialog__body {
    > div {
      line-height: 24px;
      text-align: left;
      text-indent: 24px;
    }
  }
}
</style>