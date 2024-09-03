<template>
  <main-layout>
    <div class="back">
      <span class="el-icon-back" @click="handleBack">返回</span>
    </div>

    <main :class="{ subject: !flag }">
      <div>
        <div class="title f1">
          <div class="count f1">
            <i></i>
            <div>倒计时：</div>
            <div>12:22</div>
          </div>
          <div class="score f1">
            <i></i>
            <div>分数：</div>
            <div>95分</div>
          </div>
        </div>
        <div class="info">
          <div>实训测试三</div>
          <div>
            堡垒机：
            <span>fdsaifctyodgs a-2ckr-3e2%</span>
          </div>
          <div>
            远程泉面账号密码：
            <span>dmin/123456789</span>
          </div>
          <div>
            实携环境：
            <span>研发仿真网</span>
          </div>
          <div>
            实播时间：
            <span>202312:1210:1010-2023:12121212:12</span>
          </div>
        </div>
      </div>
      <div v-if="flag">
        <div class="tab">
          <div class="tab-box">
            <div
              class="toptic"
              v-for="(item, index) in topicList"
              :key="index"
              :class="{ 'toptic-active': index == topticIndex }"
              @click="handleClick(index)"
            >{{ item }}</div>
          </div>
          <div class="hint">
            <el-radio-group v-model="radio">
              <div>
                <el-radio :label="1">已做5题</el-radio>
              </div>
              <div>
                <el-radio :label="2">未做5题</el-radio>
              </div>
            </el-radio-group>
          </div>
        </div>
        <div class="toptic-info">
          <div class="f1 toptic-info-item">
            <div>第五题:</div>
            <div>块存储快速入门</div>
          </div>
          <div class="f1 toptic-info-item">
            <div>信息描述：</div>
            <div>块存储快速入门，开始实验后，系抗会自动创建一台目建MYSQL约 源数据库 ECS 实例和一台 目标数露库 RD</div>
          </div>
        </div>
        <editor-vue class="editor" ref="editorVue" :content="content" @changeData="hChangeData" />
      </div>
      <div class="not-started" v-else>比赛未开始</div>
    </main>
    <footer>
      <el-button type="primary" @click="handleSubmit">提交</el-button>
    </footer>
  </main-layout>
</template>

<script>
import mainLayout from '@/components/mainLayout/mainLayout.vue'
import editorVue from '../list/editor.vue'
export default {
  components: {
    mainLayout,
    editorVue,
  },
  data() {
    return {
      content: null,
      topticIndex: 0,
      topicList: [
        '第一题',
        '第二题',
        '第二题',
        '第三题',
        '第四题',
        '第五题',
        '第六题',
        '第七题',
        '第八题',
        '第九题',
        '第十题',
        '第十一题',
        '第十二题',
        '第十三题',
      ],
      title: 'My Vue App',
      content: 'Welcome to my Vue app!',
      flag: true,
      radio: 1,
    }
  },
  methods: {
    handleClick(index) {
      this.topticIndex = index
    },
    handleSubmit() {
      this.$open(
        '比赛事件结束，将跳转到实训分析页面',
        () => {},
        () => {},
        '交卷提示'
      )
    },
    handleBack() {
      this.$emit('changeOpertion')
    },
    //获取到富文本编辑器的内容
    hChangeData(editDataHtml) {
      // console.log(editDataHtml)
      // 获取最新的html数据
      // this.content = editDataHtml;
      // console.log(this.content);
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';

.main-box {
  padding: 0;
  $headerHeight: 50px;
  $borderColor: #ccc;

  header {
    height: $headerHeight;
    border-bottom: 1px solid $borderColor;
    display: flex;
    align-items: center;
  }

  .subject {
    display: flex;
    flex-flow: column nowrap;
    height: calc(
      100vh - #{$headerHeight + $headerHeight + 100px}
    ); // #{} 解决scss 里面不兼容calc变量的写法

    .not-started {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 16px;
    }
  }

  main {
    padding: 0 20px;

    .count {
      display: flex;
      align-items: center;
      margin-right: 40px;
    }

    .score,
    .count {
      font-weight: 600;
      font-size: 15px;
    }

    .info {
      margin-top: 10px;
      padding: 10px 20px;
      font-weight: 600;
      font-size: 15px;
      border: 1px solid $borderColor;

      div {
        margin: 10px 0;

        span {
          font-weight: 400;
          font-size: 14px;
        }
      }
    }

    .tab {
      display: flex;
      justify-content: space-between;
    }

    .tab-box {
      margin-top: 10px;
      flex-wrap: wrap;
      display: flex;

      .toptic {
        width: 100px;
        height: 40px;
        line-height: 40px;
        text-align: center;
        border: 1px solid $borderColor;
        cursor: pointer;
        margin-bottom: 10px;
        /* 添加一些间距 */
        box-sizing: border-box;
        margin-right: -1px;
        background: #fdfdfd;
      }

      .toptic-active {
        background: $brandColor;
        color: #fff;
      }
    }

    .hint {
      width: 100px;
      margin-left: 20px;

      div {
        margin-top: 10px;
      }
    }

    .toptic-info {
      padding: 20px;
      background: #fdfdfd;
    }
  }

  .f1 {
    display: flex;
    align-items: center;
  }

  .toptic-info-item {
    margin-bottom: 10px;
    font-weight: 600;

    div:nth-of-type(2) {
      font-weight: 400;
      font-size: 14px;
    }
  }

  footer {
    text-align: center;
    line-height: $headerHeight;
    height: $headerHeight;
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
</style>