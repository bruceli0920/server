<template>
  <div class="edit-container" :class="{'edit-content-readonly': readonly}">
    <template v-if="readonly">
      <!-- <Toolbar
        style="border-bottom: 1px solid #ccc"
        :editor="editor"
        :defaultConfig="toolbarConfig"
        :mode="mode"
      /> -->
      <Editor
        v-model="html"
        class="edit-content"
        :default-config="editorConfig"
        :mode="mode"
        @onChange="onChange"
        @onCreated="onCreated"
      />
    </template>
    <template v-else>
      <Toolbar
        style="border-bottom: 1px solid #ccc"
        :editor="editor"
        :default-config="toolbarConfig"
        :mode="mode"
      />
      <Editor
        v-model="html"
        class="edit-content"
        :class="{'readonly-content': readonly}"
        :default-config="editorConfig"
        :mode="mode"
        @onChange="onChange"
        @onCreated="onCreated"
        @click.native="handleClick"
      />
    </template>
  </div>
</template>
<script>
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
export default {
  components: { Editor, Toolbar },
  props: {
    content: {
      type: String,
      default: ''
    },
    value: {
      type: String,
      default: ''
    },
    readonly: {
      type: Boolean,
      default: false
    },
    isFullScreen: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      editor: null,
      html: '',
      toolbarConfig: {},
      editorConfig: {
        placeholder: this.readonly ? '' : '请输入内容...', // || this.disabled
        readOnly: this.readonly || false, // 是否只读//|| this.disabled
        MENU_CONF: {
          //   配置上传图片
          uploadImage: {
            server: '',
            fieldName: 'file',
            meta: {},
            // 请求头
            headers: { token: localStorage.getItem('token') },
            timeout: 5 * 1000, // 5s 超时时间
            // 选择文件时的类型限制，默认为['image/*'] 如不想限制，则设置为 []
            allowedFileTypes: ['image/*'],
            maxFileSize: 30 * 1024 * 1024, // 1g //设置大点 不然图片过大会报错
            base64LimitSize: 1000000 * 1024, // 1g 以下插入 base64
            // 自定义插入图片
            customInsert(res, insertFn) {
              // res 即服务端的返回结果
              // console.log(res, "res");
              // 从 res 中找到 url alt href ，然后插图图片
              insertFn(url, alt, href)
            }
          },
          //   配置上传视频
          uploadVideo: {
            server: '',
            fieldName: 'file',
            meta: {},
            // 请求头
            headers: { token: localStorage.getItem('token') },
            timeout: 5 * 1000, // 5s 超时时间
            // 选择文件时的类型限制，默认为['video/*'] 如不想限制，则设置为 []
            allowedFileTypes: ['video/*'],
            // 自定义插入视频
            customInsert(res, insertFn) {
              insertFn(url, alt, href)
            }
          }
        }
      },

      mode: 'default' // 'default' or 'simple'
    }
  },
  watch: {
    value: {
      handler(nVal) {
        this.html = nVal || ''
      },
      immediate: true
    },
    readonly: {
      handler(nVal) {
        if (nVal) {
          this.editor?.disable()
        } else {
          this.editor?.enable()
        }
      },
      immediate: true
    }
  },
  beforeDestroy() {
    if (this.editor) {
      this.editor.destroy() // 组件销毁时，及时销毁编辑器
    }
  },
  methods: {
    getEditor() {
      return this.editor
    },
    onChange(editor) {
      this.$emit('input', this.html)
      this.$emit('changeData', this.html)
    },
    onCreated(editor) {
      this.editor = Object.seal(editor) // 一定要用 Object.seal() ，否则会报错
      this.toolbarConfig = {
        showLinkImg: false,
        uploadImgShowBase64: true,
        excludeKeys: [
          'insertVideo', // 删除视频
          'uploadVideo',
          'group-video',
          'insertImage', // 删除网络图片上传
          'insertLink', // 删除链接
          'insertTable', // 删除表格
          'codeBlock' // 删除代码块
        ]
      }
      this.editorConfig = {
        placeholder: '',
        readOnly: this.readonly || false, // false -是否只允许阅读，不可编辑//|| this.disabled
        autoFocus: true,
        MENU_CONF: {
          // 配置上传图片,只允许base64上传
          uploadImage: {
            server: '/api/upload', // 不使用
            allowedFileTypes: ['image/*'],
            maxFileSize: 1 * 1024 * 1024, // 1M
            base64LimitSize: 1 * 1024 * 1024, // 1g 以下插入 base64
            onError: (file, err, res) => {
              this.$message.warning('当前选择的图片过大！请选择1M以内')
            }
          }
        }
      }
    },
    handleClick() {
      if (this.editor.isEmpty()) {
        this.editor.focus(true)
      }
    }
  }
}
</script>
<style src="@wangeditor/editor/dist/css/style.css"></style>
<style lang="scss" scoped>
.edit-container {
  border: 1px solid #ccc;
  margin-bottom: 5px;
  &.edit-content-readonly {
    // background-color: #F5F7FA;
    border-color: #E4E7ED;
    // color: #C0C4CC;
    // cursor: not-allowed;
    ::v-deep .w-e-text-container {
      // background-color: #F5F7FA;
      border-color: #E4E7ED;
      // color: #C0C4CC;
      // cursor: not-allowed;
    }
  }
}
.edit-content {
  min-height: 350px;
  overflow-y: auto;
  max-height: calc(100% - 41px);
  &.readonly-content {
    max-height: 100%;
  }
}
::v-deep .w-e-text-placeholder {
  top: 7px;
}
</style>
