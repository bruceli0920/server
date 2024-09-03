<template>
  <div class="main-box">
    <slot></slot>
    <slot name="header"></slot>
    <slot name="main"></slot>
    <slot name="footer"></slot>
  </div>
</template>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.main-box {
  // min-height: calc(100vh - 140px);
  height: 100%;
  background: $defaultColor;
  box-shadow: 0px 2px 12px 0px rgba($importanceColor, 0.2);
  border-radius: 4px;
  padding: 0 20px 0 23px;
  margin: 0px 20px 0px;
  overflow: hidden;
}

.header {
  white-space: nowrap;
}
</style>