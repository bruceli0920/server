<template>
  <div class="cardTitleBG">
    <div
      class="title"
      :style="{
        borderRadius: borderRadius,
        background: bgColor ? bgColor : 'orange',
      }"
    >
      {{ title }}
    </div>
  </div>
</template>

<script>
export default {
  name: "",
  props: {
    borderRadius: { type: String, default: "" },
    title: { type: String, default: "标题" },
    bgColor: { type: String, default: "" },
  },
  data() {
    return {};
  },

  watch: {},

  methods: {},
  mounted() {},
};
</script>

<style lang="scss" scoped>
.cardTitleBG {
  // margin: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}
.title {
  font-size: 20px;
  font-weight: bolder;
  color: white;
  // background: orange;
  padding: 8px 48px;
}
</style>
