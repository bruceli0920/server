<template>
  <el-dialog
    title="锁屏"
    :visible.sync=this.lockState
    width="30%"
    :before-close="cancelPin"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    append-to-body
  >
    <el-input 
      placeholder="请输入锁屏密码" 
      v-model="pin" 
      show-password
      @keyup.enter.native="submitPin"
      maxlength="20"
    >
    </el-input>
    <span slot="footer" class="dialog-footer">
      <el-button @click="cancelPin">取消</el-button>
      <el-button type="primary" @click="submitPin">提交</el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  data() {
    return {
      lockState: false,
      pin: ''
    }
  },
  props: {
    lockScreen: false
  },
  watch: {
    lockScreen: {
      handler() {
        this.lockState = this.lockScreen
      },
      immediate: true
    }
  },
  methods: {
    submitPin() {
      if (this.pin === "") {
        this.$message({
          message: '密码不能为空，请重输!',
          type: 'warning'
        })
      } else {
        this.$emit("lockScreenEvent", this.pin)
        this.pin = ''
        this.lockState = false
      }
    },
    cancelPin() {
      this.$emit("cancelLockScreenEvent")
      this.lockState = false
    }
  }
}
</script>

<style scroped>
.screenlock {
  margin: 0 auto;
}
</style>
