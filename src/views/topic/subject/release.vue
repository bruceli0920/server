<template>
  <div class="release">
    <div class="search-form">
      <ex-form
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        form-type="search"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        @on-reset="handleFormReset"
        @on-search="handleFormSearch"
      />
    </div>
    <div class="table-info">
      <ex-table
        :dispaly-row-number="true"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
      >
        <template #taskTime="rowInfo">
          <div>{{ setTaskTime(rowInfo) }}</div>
        </template>
        <template #auditorTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.auditorTime) }}
          </div>
        </template>
        <template #createTime="rowInfo">
          <div>
            {{ formatTimee(rowInfo.row.createTime) }}
          </div>
        </template>

        <template #buttonSlot="rowInfo">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="handleRowRelease(rowInfo)"
              >{{ setBtnText(rowInfo) }}</el-button
            >
          </div>
        </template>
      </ex-table>
    </div>
    <el-dialog
      v-if="dialogInfo.dialogVisible"
      :title="dialogInfo.title"
      :visible.sync="dialogInfo.dialogVisible"
      :width="dialogInfo.dialogWidth"
    >
      <div v-if="dialogInfo.data.isLock == '1'">确认解锁课题？</div>
      <div v-else>确认锁定课题？</div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getTaskList, releaseTopic } from "@/api/task/index.js";
import { mapGetters } from "vuex";
import { setTaskTime, formatTimee } from "@/utils/index";
import _ from "lodash";

export default {
  name: "FortAccount",
  computed: {
    ...mapGetters(["userOrgName", "userName", "nowRoleId", "userOrgId"]),
  },
  data() {
    return {
      setTaskTime,
      formatTimee,
      searchFields: [
        {
          span: 7,
          prop: "trainingName",
          label: "活动名称",
          minWidth: "220",
          type: "input",
          config: { filterable: true },
        },
      ],
      searchData: {
        trainingName: "",
      },
      tableFileds: [
        // { prop: "id", label: "ID", columnConfig: {} },
        { prop: "trainingName", label: "活动名称", columnConfig: {} },
        // {
        //   prop: "statusName",
        //   label: "审批状态",
        //   columnConfig: {},
        // },
        {
          prop: "trainingUnitName",
          label: "组织单位",
          columnConfig: { width: "220" },
        },
        { prop: "createName", label: "组织者", columnConfig: {} },
        {
          prop: "createTime",
          label: "创建时间",
          columnConfig: { width: "220" },
          slotName: "createTime",
        },
        { prop: "auditor", label: "审批人", columnConfig: {} },
        {
          prop: "auditorTime",
          label: "审批时间",
          columnConfig: {},
          slotName: "auditorTime",
        },
        {
          prop: "taskTime",
          label: "活动时间",
          slotName: "taskTime",
          columnConfig: { width: "360" },
        }, // 包括开始结束时间
        {
          prop: "",
          label: "操作",
          slotName: "buttonSlot",
          columnConfig: { width: "90", fixed: "right" },
        },
      ],
      columnConfig: {
        minWidth: "180",
      },
      tableData: [],
      total: 0,
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50],
      },
      pageInfo: {
        pageSize: 30,
        currentPage: 1,
      },
      dialogInfo: {
        dialogVisible: false,
        title: "发布确认",
        dialogType: "add", // 可选 release offline
        dialogWidth: "50%",
        data: null,
      },
    };
  },
  mounted() {
    this.initData();
  },
  methods: {
    // 初始化数据
    initData() {
      this.getTableList();
    },
    // 查询表格数据
    getTableList() {
      const params = {
        flag: "4",
        status: "2",
        roleId: this.nowRoleId || "",
        trainingUnitCode: this.userOrgId || "",
        pageNum: this.pageInfo.currentPage || 1,
        pageSize: this.pageInfo.pageSize || 10,
        ...this.searchData,
      };
      getTaskList(params).then((res) => {
        this.tableData = res.data?.list || [];
        this.total = res.data?.total || 0;
      });
    },
    // 分页数据变化
    handlePageChange() {
      this.getTableList();
    },
    // 重置操作
    handleFormReset() {
      this.getTableList();
    },
    // 查询操作
    handleFormSearch() {
      this.getTableList();
    },
    // 发布课题
    handleRowRelease(rowInfo) {
      const { row } = rowInfo;
      this.dialogInfo.title = `确认${row?.isLock == "1" ? "解锁" : "锁定"}`;
      this.dialogInfo.type = "reseale";
      this.dialogInfo.data = _.cloneDeep(row);
      this.dialogInfo.dialogWidth = "30%";
      this.dialogInfo.dialogVisible = true;
    },

    // 确认操作
    handleConfirm() {
      const params = {
        trainingId: this.dialogInfo.data?.id || "",
        isLock: this.dialogInfo.data?.isLock == "1" ? "2" : "1", // 1-锁定 2-解锁
        operatoe: this.userName || "", // 操作人
      };
      this.dialogInfo.dialogVisible = false;
      releaseTopic(params).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg);
          this.getTableList();
        } else {
          this.$message.error(res.msg);
        }
      });
    },
    setBtnText(rowInfo) {
      const { row } = rowInfo;
      return row.isLock == "1" ? "解锁" : "锁定";
    },
    // setTaskTime(rowInfo) {
    //   const { row } = rowInfo;
    //   return `${row.startTime}-${row.endTime}`;
    // },
  },
};
</script>
<style lang="scss" scoped>
.release {
  padding: 0 20px 16px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    justify-content: space-between;
    margin-top: 16px;
    .form-content {
      flex: 1;
    }
  }
  .table-info {
    flex: 1;
    overflow: hidden;
    .button-group {
      .el-table .el-button {
        padding: 0 16px !important;
      }
    }
  }
}
::v-deep .el-table th.el-table__cell {
  background-color: rgba(231, 240, 238, 0.3);
}
::v-deep .el-select {
  width: 100%;
}
</style>