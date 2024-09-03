<template>
  <div class="container" style="height: 100%">
    <iframe
      frameborder="0"
      scrolling="no"
      id="pdf-ifram"
      style="width: 100%"
      :src=""
    ></iframe>
  </div>
</template>

<script>
// import BasicInfo from "./components/basic-info.vue"; // 基本信息

import api from "@/api/topic";
import {} from "@/api/task";
import { puclicDownloadExcel } from "@/api/public";
import _ from "lodash";
import { mapGetters } from "vuex";

export default {
  name: "PDFviewer",
  components: {},
  data() {
    return {};
  },
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal;
      },
      immediate: true,
    },
  },
  mounted() {
    // this.initData();
  },
  computed: {
    ...mapGetters(["userName"]),
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
</style>