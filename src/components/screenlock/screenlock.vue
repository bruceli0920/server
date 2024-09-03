<template>
  <div class="screenprotect">
    <svg-icon icon-class="screenunlock" class="screenlock-svg" @click="click" />
    <template v-if="lockScreen">
      <screenlock-dialog
        :lockScreen=true
        @lockScreenEvent="handleLock($event)"
        @cancelLockScreenEvent="handleCancelLock"
      />
    </template>
    <template v-if="unlockScreen">
      <screenunlock-dialog
        :unlockScreen=true
        @unlockScreenEvent="handleUnlock($event)"
      />
    </template>
  </div>
</template>

<script>
import screenlockDialog from "./screenlockDialog"
import screenunlockDialog from "./screenunlockDialog"

export default {
  name: "screenlock",
  components: {
    screenlockDialog,
    screenunlockDialog,
  },
  data() {
    return {
      lockScreen: false,
      unlockScreen: false,
      pin: ""
    }
  },
  methods: {
    click() {
      this.lockScreen = true
    },
    handleLock(value) {
      this.pin = value
      this.unlockScreen = true
    },
    handleCancelLock() {
      this.lockScreen = false
    },
    handleUnlock(value) {
      if (value === this.pin) {
        // 用户输入了正确的解锁密码
        this.unlockScreen = false
        this.lockScreen = false
        this.pin = ""
      } else {
        // 用户输入密码错误
        this.unlockScreen = true
        this.$message.error("密码错误，请重输!")
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.screenprotect {
  cursor: pointer;
}
.screenlock-svg {
  width: 20px !important;
  height: 20px !important;
  color: #fff;
  cursor: pointer;
  &:hover {
    color: #c4c4c4;
  }
}
::v-deep .el-dialog {
  margin-top: 30vh !important;
  min-width: 450px;
}
</style>
