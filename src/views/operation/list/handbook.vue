<template>
  <div>
    <el-dialog title="实验手册" :visible.sync="dialogVisible" width="30%" :before-close="handleClose">
      <span>
        对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，
        让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  props: ['dialogVisible'],
  data() {
    return {}
  },
  methods: {
    handleClose(done) {
      this.$emit('closeDialog')
    },
  },
}
</script>

<style lang="scss" scoped>
.el-dialog {
  span {
    display: inline-block;
    max-height: 570px;
    overflow-y: scroll;
    font-family: PingFangSC;
    font-weight: 400;
    font-size: 14px;
    color: #333333;
    line-height: 34px;
    text-align: left;
    font-style: normal;
  }
}
</style>