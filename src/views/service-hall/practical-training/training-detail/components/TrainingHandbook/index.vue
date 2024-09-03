<template>
  <div class="basicInfo">
    <CardTitle title="培训手册"></CardTitle>
    <div class="container">
      <el-table :data="topicAttachments" style="width: 100%" row-key="id">
        <el-table-column label="培训手册名称" prop="attachmentName"
          ><template slot-scope="scope">
            <!-- <span>课题{{ numToChinese(scope.$index) }}：</span> -->
            {{ scope.row.attachmentName }}
          </template>
        </el-table-column>

        <el-table-column width="180" label="操作" prop="ossUrl"
          ><template slot-scope="scope">
            <el-button
              type="primary"
              size="small"
              class="btn"
              @click="previewHandbook(scope.row)"
            >
              查看
            </el-button>
            <el-button
              type="primary"
              size="small"
              class="btn"
              @click="handleDownLoad(scope.row)"
            >
              下载
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { BASICINFO } from "./data";
import { downOSSFile } from "@/api/console/operation.js";
import { puclicDownloadExcel } from "@/api/public";
export default {
  name: "",
  components: { CardTitle },
  props: {
    infos: {},
  },
  data() {
    return { basicInfo: BASICINFO, tableData: [{ name: "1111" }] };
  },
  watch: {},
  computed: {
    topicAttachments() {
      return this.infos.topicAttachments || [];
    },
  },

  methods: {
    handleDownLoad(row) {
      const params = { 
        filePath: row.type == 1 ? row.ossUrl : row.localUrl,
        flag: false
      };
      downOSSFile(params).then((res) => {
        const { data, fileName } = res;
        if (data.type === "application/json")
          return this.$message.error("文件导出异常，请联系管理员");
        puclicDownloadExcel(data, row.attachmentName);
        return;
        let blob = new Blob([res], { type: "pplication/pdf" });
        const link = document.createElement("a");
        link.style.display = "none"; // 隐藏标签
        link.href = window.URL.createObjectURL(blob);
        link.download = row.attachmentName;
        // document.body.appendChild(link);
        link.click();
        URL.revokeObjectURL(link.href); // 释放URL 对象(弹出框进行下载)
      });
    },

    previewHandbook(row) {
      const params = {
        filePath: row.type == 1 ? row.ossUrl : row.localUrl,
        flag: true,
      };
      downOSSFile(params).then((res) => {
        const { data, fileName } = res;
        if (data.type === "application/json")
          return this.$message.error("文件导出异常，请联系管理员");
        let fileUrl = window.URL.createObjectURL(
          new Blob([data], { type: "application/pdf" })
        );
        window.open(`${fileUrl}#filename=${fileName}`, "_blank");
      });
    },
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  padding-top: 20px;
  width: 100%;
  .container {
    height: calc(100% - 39px);
    // display: flex;
    border: 1px solid #4fc1b0;

    min-width: 408px;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding: 12px 20px;
    padding-top: 30px;
  }

  ::v-deep .el-table th.el-table__cell {
    background-color: rgba($color: #4fc1b0, $alpha: 0.2) !important;
  }
}
</style>
