<template>
  <div class="operation-box">
    <div class="titlte">操作指引</div>
    <div class="bottom-box">
      <div class="item" v-for="(item, index) in list" :key="index">
        <div class="itemTitlte">{{ item.titlte }}</div>
        <div class="itemContent">{{ item.content }}</div>
        <div class="button" @click="handleClick">
          <el-button :disabled="index == 1" >Go</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      list: [
        {
          titlte: "快速入口",
          content: "快速跳到操作页面",
        },
        {
          titlte: "操作介绍",
          content: "展示操作视频",
        },
      ],
    };
  },
  methods: {
    handleClick() {
      this.$router.push({ path: "/operation/console", query: { flag: true } });
    },
  },
};
</script>

<style lang="scss" scoped>
.operation-box {
  margin-top: 30px;
  .titlte {
    font-size: 26px;
    font-family: PingFangSC, PingFang SC;
    font-weight: 500;
    color: #333333;
    padding: 50px 0 10px 0;
  }
  .bottom-box {
    display: flex;
    // justify-content: space-around;
    color: #fff;
    .item {
      width: calc((100% - 60px) / 4);
      // height: 295px;
      padding: 20px;
      margin-right: 20px;
      padding-bottom: 50px;
      background: rgba(9, 178, 142, 0.9);

      border-radius: 5px;
      .itemTitlte {
        width: 192px;
        font-size: 48px;
        font-family: PangMenZhengDao, PangMenZhengDao;
        font-weight: normal;
        color: #ffffff;
      }
      .itemContent {
        width: 360px;
        font-size: 24px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 500;
        color: #ffffff;
        margin: 10px 0;
      }
    }
    .button {
     margin-top: 30px;
      button {
        width: 126px;
        height: 40px;
        border-color: #38cfaf;
        background: linear-gradient(360deg, #006e61 0%, #38cfaf 100%);
        border-radius: 4px;
        color: #ffffff;
      }
    }
  }

}
</style>