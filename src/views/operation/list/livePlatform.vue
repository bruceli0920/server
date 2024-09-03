<template>
  <div class="livePlatfrom-panel">
    <div>
      <div class="back">
        <span class="el-icon-back" @click="handleBack">返回</span>
        <div class="top">
          <div>
            <span>耗时:</span>
            <span>12:22</span>
          </div>
        </div>
      </div>

      <div class="center">
        <div style="border-right: 1px solid #eeeeee">
          <div class="title">ECS实例并部署应用</div>
          <div>堡垒机：fdsaifdbycdgs a-2cfkr-3e2fs</div>
          <div>堡垒机账号密码：admin/123456789</div>
          <div>ascm账号密码：admin/123456789</div>
          <div>aso账号密码：admin/123456789</div>
        </div>
        <div>
          <div class="title">实验手册</div>
          <div class="manualList">
            <div v-for="(item, index) in manualList" :key="index" class="item">
              <div>{{ item.title }}</div>
              <div>{{ item.content }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="hint">
        *请按实验手册要求步骤完成操作，并将关键内容回填到下方答题区中保存提交
      </div>
      <editor-vue
        class="editor"
        ref="editorVue"
        :content="content"
        @changeData="hChangeData"
      />
      <div style="text-align: center">
        <span class="hint" style="margin: 0 10px"
          >*请注意及时保存，防止丢失</span
        >
        <el-button class="button-append" type="primary" @click="save"
          >保存</el-button
        >
        <el-button class="button-append" type="primary">提交</el-button>
      </div>
    </div>
    <handbook
      :dialogVisible="dialogVisible"
      @closeDialog="closeDialog"
    ></handbook>
  </div>
</template>

<script>
import editorVue from "./editor.vue";
import Handbook from "./handbook.vue";
import api from "@/api/list";
export default {
  props: ["itemDetail"],
  components: { editorVue, Handbook },
  data() {
    return {
      content: null,
      dialogVisible: false,
      manualList: [
        {
          title: "步骤一",
          content:
            "对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。",
        },
        {
          title: "步骤二",
          content:
            "对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。",
        },
        {
          title: "步骤三",
          content:
            "对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。",
        },
      ],
    };
  },
  mounted() {},
  methods: {
    //获取到富文本编辑器的内容
    hChangeData(editDataHtml) {
      // 获取最新的html数据
      this.content = editDataHtml;
      this.itemDetail.answerContent = this.content;
    },
    handleBack() {
      this.$emit("changeFlag");
    },
    check() {
      this.dialogVisible = !this.dialogVisible;
    },
    closeDialog() {
      this.dialogVisible = !this.dialogVisible;
    },
    async savePersonContent() {
      const {
        beginTime,
        endTime,
        envId,
        introduction,
        name,
        operationType,
        ...data
      } = this.itemDetail;
      const { code, msg } = await api.savePersonContent(data);
      if (code == 200) {
        this.$message.success(msg);
        this.$emit("changeFlag",true);
      }
    },
    save() {
      if (this.content) {
        this.savePersonContent();
      } else {
        this.$message.error("请完成答题区内容！");
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.livePlatfrom-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0 20px;
  background: #fff;
  // padding: 20px 10px;
  .top {
    display: flex;
    justify-content: space-between;
    > div {
      font-family: PingFangSC, PingFang SC;
      font-weight: 500;
      font-size: 18px;
      color: #333333;
      line-height: 16px;
      text-align: left;
      font-style: normal;
      > span {
        margin: 0 5px;
      }
    }
  }
  .center {
    height: 282px;
    display: flex;
    justify-content: space-between;
    border-radius: 2px;
    border: 1px solid #eeeeee;
    text-align: left;
    margin-bottom: 15px;
    line-height: 32px;
    > div {
      width: 50%;
      padding: 10px 20px;
    }
    .title {
      font-family: PingFangSC, PingFang SC;
      font-weight: 500;
      font-size: 20px;
      color: #333333;
      margin-bottom: 10px;
    }
    .manualList {
      max-height: 220px;
      overflow-y: scroll;
      .item {
        font-size: 12px;
        line-height: 20px;
        color: #999999;
      }
    }
  }
  .hint {
    font-family: 微软雅黑, sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 14px;
    color: rgb(217, 0, 27);
    margin-bottom: 5px;
  }
  .back {
    display: flex;
    align-items: center;
    justify-content: space-between;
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