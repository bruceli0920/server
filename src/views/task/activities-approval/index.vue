<template>
  <div class="roles-management">
    <!-- <div class="search-form">
      <ex-form
        form-type="search"
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        :model="searchParams"
        label-suffix="："
        label-width="100px"
      >
      </ex-form>

      <el-button size="mini" type="primary" @click="popCreatRole(true, 'add')"
        >新建任务</el-button
      >
    </div> -->
    <!--   row-type="multiple" :dispaly-row-number="true" -->
    <div class="table-info">
      <ex-table
        v-loading="loading"
        :dispalyRowNumber="true"
        :page-config="pageConfig"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="100"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        @page-change="handlePageChange"
      >
        <!--{{curRow.startTime}} - {{curRow.endTime}}  -->

        <template #statusSlot="{ row }">
          <div>{{ statusObj[row.status] }}</div>
        </template>
        <template #createTime="{ row }">
          <div>
            {{ formatTime(row.createTime) }}
          </div>
        </template>
        <template #updateTime="{ row }">
          <div>
            {{ formatTime(row.updateTime) }}
          </div>
        </template>
        <template #auditTimeSlot="{ row }">
          <div>
            {{ setTaskTime(row) }}
          </div>
        </template>

        <template #buttonSlot="{ row }">
          <div class="button-group">
            <el-button
              v-if="row.status == 2 || row.status == 3"
              size="mini"
              type="text"
              @click="handleCheckorAudit(row, 'CHECK')"
              >查看</el-button
            >
            <el-button
              v-if="row.status == 1"
              size="mini"
              type="text"
              @click="handleCheckorAudit(row, 'AUDIT')"
              >审批
            </el-button>
          </div>
        </template>
      </ex-table>
    </div>
  </div>
</template>

<script>
import Creatrole from "./components/CreatRole";
import { tableFileds, statusObj } from "./data.js";
import { Message } from "element-ui";
import dayjs from "dayjs";
import { getActivitiesList } from "@/api/activityAudit.js";
import { mapGetters } from "vuex";

export default {
  name: "",
  components: { Creatrole },
  data() {
    return {
      loading: false,
      tableFileds: tableFileds,
      statusObj,
      columnConfig: {
        minWidth: "180",
      },
      total: null,
      tableData: [],
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50],
      },
      pageInfo: {
        pageSize: 10,
        currentPage: 1,
      },
      curRow: {},
    };
  },
  mounted() {
    this.initData();
  },
  computed: {
    ...mapGetters(["userOrgName", "userName", "nowRoleId", "userOrgId"]),
  },
  methods: {
    initData() {
      this.getTableList();
    },
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD hh:mm") : "";
      return _time;
    },
    setTaskTime(row) {
      // const { row } = rowInfo;
      const startTime = row.startTime
        ? dayjs(row.startTime).format("YYYY-MM-DD hh:mm")
        : "";
      const endTime = row.endTime
        ? dayjs(row.endTime).format("YYYY-MM-DD hh:mm")
        : "";
      return `${startTime} 至 ${endTime}`;
    },
    getTableList() {
      this.loading = true;
      const { currentPage, pageSize } = this.pageInfo;
      this.loading = false;
      this.tableData = [
        { id: 1, status: 1 },
        { id: 2, status: 2 },
        { id: 2, status: 3 },
      ];
      // return;

      getActivitiesList({
        roleId: this.nowRoleId,
        trainingUnitCode: "" + this.userOrgId || "" + 1001,
        pageNum: currentPage,
        pageSize,
        flag: "2",
      })
        .then((res) => {
          const { msg, code, data } = res || {};
          this.loading = false;
          if (code === 200) {
            this.total = data.total;
            this.tableData = data.list;
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.loading = false;
        });
    },
    handlePageChange() {
      this.getTableList();
    },

    handleCheckorAudit(row, type) {
      this.curRow = row;
      this.$router.push({
        path: "/nomenubackend/rwsp",
        query: {
          type: type,
          id: row?.id,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.roles-management {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    justify-content: space-between;
    .form-content {
      flex: 1;
    }
  }
  .table-info {
    flex: 1;
    .button-group {
      .el-table .el-button {
        padding: 0 16px !important;
      }
    }
  }

  .delPop {
    .htitle {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 22px;
    }
    .tip {
      color: red;
    }
  }
  ::v-deep .el-table {
    max-height: unset !important;
  }
}

::v-deep .el-dialog__body {
  padding: 36px 22px 48px;
  padding-left: 36px;
}
::v-deep .el-dialog__header {
  // display: none;
  border: none;
}

::v-deep .el-dialog__footer {
  padding-bottom: 36px !important;
}

::v-deep .el-table__header-wrapper {
  max-height: 600px;
}
</style>
