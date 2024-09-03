<template>
  <el-dialog
    title="解锁"
    :visible.sync=this.unlockState
    width="30%"
    lock-scroll
    :show-close="negative"
    :close-on-click-modal="negative"
    :close-on-press-escape="negative"
    append-to-body
  >
    <el-input 
      placeholder="请输入解锁密码" 
      v-model="pin" 
      show-password 
      @keyup.enter.native="submitPin"
      maxlength="20"
    >
    </el-input>

    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        @click="submitPin"
      >确定
      </el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  data() {
    return {
      unlockState: false,
      negative: false,
      pin: ''
    }
  },
  props: {
    unlockScreen: false
  },
  watch: {
    unlockScreen: {
      handler() {
        this.unlockState = this.unlockScreen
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
        this.$emit("unlockScreenEvent", this.pin)
        this.pin = ''
      }
    }
  }
}
</script>
