<template>
  <div class="page-box">
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="page"
      :page-size="10"
      layout="total, prev, pager, next, jumper"
      :total="total"
    >
    </el-pagination>
  </div>
</template>

<script>
export default {
  name: "",

  components: {},

  props: {
    total: Number,
  },

  data() {
    return {
      page: 1,
    };
  },

  computed: {},

  watch: {},

  created() {},

  mounted() {},

  methods: {
    handleSizeChange(val) {
      this.$emit("changeSize", val);
    },
    handleCurrentChange(val) {
      this.$emit("changePage", val);
    },
  },
};
</script>

<style scoped>
.page-box {
  display: flex;
  justify-content: flex-end;
  /* padding: 20px 20px; */
}
</style>
