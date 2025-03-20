<template>
  <div class="card-item" :style="cardStyle">
    <div class="card-item-content">
      <div class="main">
        <div>{{ title }}</div>
        <div>{{ count }}</div>
      </div>
      <div v-if="$slots.cardIcon" class="icon">
        <slot name="cardIcon" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CardItem',
  props: {
    backgroundColor: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    count: {
      type: String || Number,
      default: ''
    }
  },
  computed: {
    cardStyle() {
      console.log(this.$slots)
      return {
        backgroundColor: this.backgroundColor
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.card-item {
    width: 360px;
    height: 200px;
    min-width: 360px;
    margin-right: 20px;
    border-radius: 4px;
    color: #ffffff;
    display: flex;
    align-items: center;
    padding: 16px;
    .card-item-content {
        width: 100%;
        height: 80px;
        display: flex;
        justify-content: space-between;
        .card-icon {
            color: #ffffff;
            width: 44px;
            height: 44px;
        }
        .main {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .icon {
            height: 100%;
            display: flex;
            align-items: center;
            margin-left: 12px;
        }
    }
}
</style>
