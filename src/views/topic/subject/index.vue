<template>
  <div class="operantions-announcement">
    <div class="search-form">
      <el-button size="mini" type="primary" @click="handleAdd"
        >新增分类</el-button
      >
    </div>
    <div class="table-info">
      <ex-table
        row-type=" "
        :dispaly-row-number="false"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
      >
        <template #createTime="rowInfo">
          <div>
            {{ formatTime(rowInfo.row.createTime) }}
          </div>
        </template>
        <template #buttonSlot="data">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="handleEdit(data.row, false)"
              >查看</el-button
            >
            <el-button
              size="mini"
              type="text"
              @click="handleEdit(data.row, true)"
              >编辑</el-button
            >
            <el-button size="mini" type="text " @click="handleDelete(data.row)"
              >删除</el-button
            >
          </div>
        </template>
      </ex-table>
    </div>

    <!-- 创建弹框 -->
    <template v-if="dialogVisible">
      <add-subject
        :dialogVisible="dialogVisible"
        @closeDialog="closeDialog"
        :detailData="detailData"
        :titleData="titleData"
      ></add-subject>
    </template>
  </div>
</template>

<script>
import api from "@/api/topic";
import AddSubject from "./dialog/addClassify.vue";
import dayjs from "dayjs";
export default {
  name: "subject",
  components: {
    AddSubject,
  },
  data() {
    return {
      tableFileds: [
        // { prop: "id", label: "ID", type: "input", columnConfig: {} },
        { prop: "name", label: "分类名称", type: "input", columnConfig: {} },
        { prop: "describes", label: "简介", type: "input", columnConfig: {} },
        // { prop: 'duration', label: '时长', type: 'input', columnConfig: {} },
        {
          prop: "createName",
          label: "组织者",
          type: "input",
          columnConfig: {},
        },
        {
          prop: "createTime",
          label: "创建时间",
          slotName: "createTime",
          type: "input",
          columnConfig: {},
        },
        // {
        //   prop: "updateName",
        //   label: "修改人",
        //   type: "input",
        //   columnConfig: {},
        // },
        // {
        //   prop: "updateTime",
        //   label: "更新时间",
        //   type: "input",
        //   columnConfig: {},
        // },
        // {
        //   prop: "status",
        //   label: "上下架",
        //   type: "Number",
        //   rowType: "switch",
        //   columnConfig: {},
        // },
        { prop: "", label: "操作", slotName: "buttonSlot", columnConfig: {} },
      ],
      tableData: [],
      total: null,
      columnConfig: {
        minWidth: "180",
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50],
      },
      pageInfo: {
        pageSize: 10,
        currentPage: 1,
      },
      detailData: null, //详情信息
      titleData: 0, //弹窗标题
      dialogVisible: false,
      isListed: 1, //1已上线 0 下线
    };
  },

  mounted() {
    this.initData();
  },

  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD hh:mm") : "-";
      return _time;
    },
    initData() {
      this.getTableList();
    },
    async getTableList() {
      const params = {
        pageSize: this.pageInfo.pageSize,
        pageNum: this.pageInfo.currentPage,
      };
      const { code, msg, data } = await api.pageTopicType(params);
      if (code == 200) {
        this.total = data.total;
        this.tableData = data.list;
      }
    },
    handlePageChange() {
      this.getTableList();
    },
    closeDialog() {
      this.dialogVisible = !this.dialogVisible;
      this.getTableList();
    },
    handleAdd() {
      this.titleData = 0;
      this.detailData = null;
      this.dialogVisible = !this.dialogVisible;
    },
    handleEdit(row, flag) {
      if (flag) {
        this.titleData = 1;
      } else {
        this.titleData = 2;
      }
      this.detailData = row;
      this.dialogVisible = !this.dialogVisible;
    },
    handleDelete(row) {
      this.$open("删除确认", "是否确认删除当前试题", async () => {
        const { msg, code } = await api.deleteTopic({ id: row.id });
        if (code == 200) {
          this.$message.success(msg);
          this.getTableList();
        } else {
          this.$message.error(msg);
        }
      });
    },
    handleIsListed(row) {
      const params = { id: row.id, isListed: null };
      if (row.isListed == 1) {
        params.isListed = 2;
        this.$open("下架确认", "是否确认下架当前试题", async () => {
          const { msg, code } = await api.putOrOffTOpContent(params);
          if (code == 200) {
            this.$message.success(msg);
            this.getTableList();
          } else {
            this.$message.error(msg);
          }
        });
      } else {
        params.isListed = 1;
        this.$open("上架确认", "是否确认上架当前试题", async () => {
          const { msg, code } = await api.putOrOffTOpContent(params);
          if (code == 200) {
            this.$message.success(msg);
            this.getTableList();
          } else {
            this.$message.error(msg);
          }
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.operantions-announcement {
  height: 100%;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  .search-form {
    text-align: right;
    margin-bottom: 8px;
    .form-content {
      flex: 1;
      overflow: hidden;
    }
  }
  .table-info {
    flex: 1;
    .button-group {
      ::v-deep.el-button {
        padding: 0 10px !important;
      }
    }
  }
}
</style>
