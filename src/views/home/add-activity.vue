<template>
  <div class="add-activity">
    <div class="activity-content">
      <editor-vue ref="editorVue" class="editor" :content="content" @changeData="hChangeData" />
    </div>
    <div class="add-footer">
      <el-button type="primary" @click="addActivity">新增</el-button>
    </div>
  </div>
</template>

<script>
import editorVue from '@/views/operation/list/editor.vue'
export default {
  name: '',
  components: {
    editorVue
  },
  data() {
    return {
      content: null,
      contentHtml: ''
    }
  },
  methods: {
    addActivity() {},
    hChangeData(editDataHtml) {
      this.contentHtml = editDataHtml
    }
  }
}
</script>

<style lang="scss" scoped>
.add-activity {
    height: 100%;
    .activity-content {
        height: 100%;
    }
    .add-footer {
        text-align: center;
    }
}
</style>
