<template>
  <div class="login-bg">
    <img src="@/icons/images/login/login-bg-top.png" class="login-bg-top">
    <img src="@/icons/images/login/login-bg-leftdown.png" class="login-bg-left-down">
    <img src="@/icons/images/login/login-bg-rightdown.png" class="login-bg-right-down">

    <div class="login-fg">
      <div class="login-fg-left">
        <div class="login-guest-name">实训云</div>
        <img src="@/icons/images/login/login-fg-left.png" class="login-fg-left-img">
      </div>
      <login-main />
    </div>
  </div>
</template>

<script>
import loginMain from "./loginMain"
export default {
  name: 'login',
  components: {
    loginMain
  },
  watch: {
  },
  methods: {
  }
}
</script>

<style lang="scss" scoped>
.login-bg {
  // position: relative;
  display: flex;
  // justify-content: center;
  // align-items: center;
  min-height: 100%;
  width: 100%;
  height: 100%;
  background-color: red; /* 不支持线性的时候显示 */
  background: linear-gradient(90deg, #4568DC 0%, #B06AB3 100%);
  border: 1px solid #979797;
  filter: blur(0px);

  .login-bg-top {
    position: absolute;
    float: left;
    top: 0;
    left: 0;
    width: 100%;
    max-width: 100%;
    opacity: 0.2;
  }
  .login-bg-left-down {
    position: absolute;
    left: 0;
    bottom: 0;
    height: auto;
    max-width: 30%;
    // opacity: 0.2;
  }
  .login-bg-right-down {
    position: absolute;
    right: 0;
    bottom: 0;
    height: auto;
    max-width: 50%;
    opacity: 0.2;
  }
  .copyright-text {
    position: absolute;
    left: 50%;
    margin-left: -172px;
    bottom: 67px;
    height: 17px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 17px;
  }
  .technology-support {
    position: absolute;
    left: 50%;
    margin-left: -102px;
    bottom: 40px;
    height: 17px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 17px;
  }
  .login-fg {
    z-index: 1;
    margin: auto;
    width: 1046px;
    height: 640px;
    background: #FFFFFF;
    box-shadow: 0px 3px 124px 0px rgba(0, 0, 0, 0.5);
    border-radius: 4px;

    .login-fg-left {
      // position: relative;
      float: left;
      width: 523px;
      height: 640px;
      background: linear-gradient(45deg, #4568DC 0%, #B06AB3 100%);
      border-radius: 4px 0px 0px 4px;

      .login-guest-log {
        float: left;
        margin-top: 19px;
        margin-left: 20px;
        width: 48px;
        height: 64px;
      }

      .login-guest-name {
        float: left;
        margin-top: 36px;
        margin-left: 8px;
        width: 106px;
        height: 48px;
        font-size: 24px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #192B68;
        line-height: 33px;
      }

      .login-fg-left-img {
        float: left;
        margin-top: -40px;
        width: 100%;
        height: 85%;
      }
    }
  }
}
</style>