<template>
  <div class="cardTitleBG">
    <!-- <div class="titlePre"></div> -->
    <div class="title">{{ title }}</div>
  </div>
</template>

<script>
export default {
  name: "",
  props: {
    title: { type: String, default: "标题" },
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
.titlePre {
  margin-right: 8px;
  height: 20px;
  background-color: #067878;
  width: 5px;
}
.title {
  font-size: 18px;
  font-weight: bolder;
  margin: 10px 0px;
}
</style>
