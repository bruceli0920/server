// 放缩页面比例
export function scaleScreen() {
  // 设计稿尺寸
  // const targetWidth = 1828;
  // const targetHeight = 911;
  // const targetRatio = targetWidth / targetHeight;
  // const targetWidth = 1920;
  // const targetHeight = 1080;
  // const targetWidth = process.env.VUE_APP_SCREEN_WIDTH || 1828;
  // const targetHeight = process.env.VUE_APP_SCREEN_HEIGHT || 911;
  // 设计稿宽高比例
  const targetWidth = 1920
  const targetHeight = 1080
  const targetRatio = 16 / 9
  // 获取当前设备（浏览器）的宽高
  const currentWidth = document.documentElement.clientWidth || document.body.clientWidth
  const currentHeight = document.documentElement.clientHeight || document.body.clientHeight
  // 计算放缩比例(屏幕过宽，根据高度计算)
  let scaleRatio = currentWidth / targetWidth
  // 当前宽高比
  const currentRation = currentWidth / currentHeight
  const backgroundImg = require('@/assets/image/lg-screen-bg.jpg')
  if (currentRation > targetRatio) {
    // 屏幕过宽，根据高度计算放缩比例
    scaleRatio = currentHeight / targetHeight
    document.body.style = `
            width:  ${targetWidth}px;
            height: ${targetHeight}px;
            position: relative;
            left: 50%;
            transform: scale(${scaleRatio}) translateX(-50%);
            transform-origin: left top;
            background-color: #0f151f;
            background-image: url('${backgroundImg}');
            background-position: center center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-size: cover;
        `
  } else {
    document.body.style = `
            width:  ${targetWidth}px;
            height: ${targetHeight}px;
            position: relative;
            top: 50%;
            transform: scale(${scaleRatio}) translateY(-50%);
            transform-origin: left top;
            background-color:#0f151f;
            background-image: url('${backgroundImg}');
            background-position: center center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-size: cover;
        `
  }
}
// background-color: #0f837a;
// background-color: #12171e;
export function resetScaleScreen() {
  document.body.style = ''
}
