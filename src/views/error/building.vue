<template>
  <div class="building-container">
    <div class="wscn-building">
      <div class="pic-building">
        <img src="@/assets/image/building.svg" alt="404">
      </div>
      <div class="bullshit">
        <div class="bullshit__info">
          该项目正在建设中，敬请期待…
        </div>
        <div style="text-align: center; margin-right: 15px;">
          <router-link to="/" class="bullshit__return-home">
            返回首页
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'Page404',
  computed: {
    message() {
      return '找不到网页！'
    }
  }
}
</script>

<style lang="scss" scoped>
.building-container{
  transform: translate(-50%,-50%);
  position: absolute;
  top: 40%;
  left: 50%;
}
.wscn-building {
  position: relative;
  width: 1200px;
  padding: 0 50px;
  overflow: hidden;
  .pic-building {
    margin-left: auto;
    margin-right: auto;
    position: relative;
    //float: left;
    width: 280px;
    overflow: hidden;
  }
  .bullshit {
    position: relative;
    //float: left;
    margin-left: auto;
    margin-right: auto;
    width: 280px;
    padding: 30px 0;
    overflow: hidden;

    &__info {
      padding-left: 20px;
      font-size: 16px;
      font-weight: normal;
      font-stretch: normal;
      letter-spacing: 0px;
      color: #748aa1;
      line-height: 21px;
      opacity: 0;
      margin-bottom: 30px;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-delay: 0.2s;
      animation-fill-mode: forwards;
    }
    &__return-home {
      display: inline-block;
      width: 110px;
      height: 36px;
      background: #597EF7;
      border-radius: 4px;
      text-align: center;
      color: #ffffff;
      opacity: 0;
      font-size: 14px;
      line-height: 36px;
      cursor: pointer;
      animation-name: slideUp;
      animation-duration: 0.5s;
      animation-delay: 0.3s;
      animation-fill-mode: forwards;
    }
    @keyframes slideUp {
      0% {
        transform: translateY(60px);
        opacity: 0;
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }
  }
}
</style>
