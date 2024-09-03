<template>
  <el-dialog
    :title="title"
    width="50%"
    :visible.sync="dialogVisible"
    @close="handleClose"
    :modal="modal"
  >
    <div class="file-import">
      <div class="file-import-content">
        <div class="upload-label">
          <span v-if="label">{{ label }}：</span>
        </div>
        <el-upload
          :accept="accept"
          class="file-upload"
          ref="batchUpload"
          name="file"
          :show-file-list="true"
          :auto-upload="false"
          :action="uploadUrl"
          multiple
          :headers="myHeaders"
          :limit="1"
          :data="{ fileTypeId: 2 }"
          :on-change="handleFileChange"
          :on-remove="handleFileRemove"
        >
          <div v-if="displayAddFileBtn" class="upload-btn">+</div>
        </el-upload>
      </div>
      <div class="tip" v-if="tip">{{ tip }}</div>
      <el-button v-if="hasTemplate" type="text" @click="handleDownload"
        >下载模板</el-button
      >
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleCommit">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { Message } from "element-ui";
export default {
  name: "FileImport",
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    modal: {
      type: Boolean,
      default: true,
    },
    // 有模板下载
    hasTemplate: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      default: "标题",
    },
    label: {
      type: String,
      default: "文件上传",
    },
    tip: { type: String, default: "" },

    accept: { type: String, default: "" },
  },
  data() {
    return {
      dialogVisible: false,
      uploadUrl: "",
      myHeaders: null,
      filePactList: [],
    };
  },
  computed: {
    displayAddFileBtn() {
      return !this.filePactList.length;
    },
  },
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal;
      },
      immediate: true,
    },
  },
  methods: {
    handleClose() {
      this.$emit("input", false);
      this.$emit("on-close");
    },
    // 下载模板
    handleDownload() {
      this.$emit("download-template");
    },
    handleCommit() {
      this.$emit("on-submit", this.filePactList);
    },
    handleFileChange(file, fileList) {
      if (this.accept) {
        const fileSuffix = file.name.substring(file.name.lastIndexOf(".") + 1);
        const acccptList = this.accept
          .split(",")
          ?.map((ele) => ele.substring(ele.lastIndexOf(".") + 1));

        const extensionFlag = acccptList.includes(fileSuffix);
        if (!extensionFlag) {
          Message.error(tip);
          return false;
        }
      }

      this.filePactList = fileList;
    },
    handleFileRemove(file, fileList) {
      this.filePactList = fileList;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body {
  padding: 30px 20px !important;
}
.tip {
  padding: 12px 20px;
}
.file-import {
  .file-import-content {
    display: flex;
    align-content: center;
    padding: 0 20px;
    .upload-label {
      display: flex;
      align-items: center;
    }

    .upload-btn {
      border: 1px dashed #dedede;
      width: 45px;
      height: 45px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 18px;
      color: #d9d9d9;
      &:hover {
        color: #09b28e;
        border-color: #09b28e;
      }
    }
    .file-upload {
      display: flex;
      align-items: center;
      ::v-deep .el-upload-list__item:first-child {
        margin-bottom: 5px;
        margin-top: 5px;
      }
    }
  }
}
</style>