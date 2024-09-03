<template>
  <div>
    <el-image-viewer
      v-if="previewStatus"
      :on-close="closeViewer"
      :url-list="[previewUrl]"
    />
  </div>
</template>
<script>
// 导入组件
import ElImageViewer from "element-ui/packages/image/src/image-viewer";

export default {
  name: "Index",
  components: { ElImageViewer },
  props: {
    previewStatus: {
      type: Boolean,
      default: false,
    },
    previewUrl: String
  },
  data() {
    return {};
  },
  methods: {
    // 关闭查看器
    closeViewer() {
      this.$emit("closeViewer")
    },
  },
};
</script>