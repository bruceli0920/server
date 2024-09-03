<template>
  <div class="mainBox">
    <home-header class="homeHeder"></home-header>
    <home-bottom class="homeBottom"></home-bottom>
  </div>
</template>

<script>
import homeHeader from './header.vue'
import homeBottom from './bottom.vue'
export default {
  
  name: 'home',
  components: {
    homeHeader,
    homeBottom,
  },
  props: {},

  data() {
    return {}
  },

  computed: {},

  watch: {},

  created() {},

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.mainBox {
  min-height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
  padding: 0 20px 0 0px;
  margin: 0px 20px 0px;
  .homeHeder {
    height: 450px;
  
  }
  .homeBottom {
    flex: 1;
  }
}

</style>
