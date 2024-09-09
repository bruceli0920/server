


<template>
  <div class="roles-management">
    <div class="search-form">
      <!-- <ex-form
        form-type="search"
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        :model="searchParams"
        label-suffix="："
        label-width="100px"
      >
      </ex-form> -->
    </div>
    <div class="table-info">
      <ex-table
        v-loading="loading"
        :dispaly-row-number="true"
        :page-config="pageConfig"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="total"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        :display-paping="true"
        @page-change="handlePageChange"
      >
        <template #startTime="{ row }">
          <div>
            {{ formatTime(row.startTime) }}
          </div>
        </template>
        <template #endTime="{ row }">
          <div>
            {{ formatTime(row.endTime) }}
          </div>
        </template>
        <template #buttonSlot="{ row }" v-if="!isOtherRole">
          <div class="button-group">
            <el-button
              size="mini"
              type="text"
              @click="goNext(row)"
              :disabled="isOtherRole"
              >进入</el-button
            >
          </div>
        </template>
      </ex-table>
    </div>
  </div>
</template>

<script>
import { tableFileds, tableFileds2 } from "./data.js";
import { Message } from "element-ui";
import { mapGetters } from "vuex";
import dayjs from "dayjs";

import { getLookBackList } from "@/api/console/lookback";

export default {
  name: "",
  components: {},
  data() {
    return {
      // searchFields,
      // searchParams: {
      //   status: "",
      // },
      loading: false,
      // tableFileds: tableFileds:tableFileds2,
      tableData: [],
      columnConfig: {
        minWidth: "180",
      },
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50],
      },
      total: 0,
      pageInfo: {
        pageSize: 10,
        currentPage: 1,
      },
    };
  },
  computed: {
    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
      "roleGrade",
    ]),
    isOtherRole() {
      if ([3, 5, "3", "5"].includes(this.roleGrade)) {
        return true;
      }
      return false;
    },
    tableFileds() {
      // console.log(this.roleGrade);
      
      if ([1, 2, "1", "2"].includes(this.roleGrade)) return tableFileds;
      if ([4, "4"].includes(this.roleGrade)) return tableFileds2;
      return tableFileds;
    },
  },
  mounted() {
    this.initData();
  },
  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD HH:mm") : "-";
      return _time;
    },

    initData() {
      this.getTableList();
    },
    getTableList() {
      this.loading = true;
      const { currentPage, pageSize } = this.pageInfo;
      getLookBackList({
        userId: this.userId,
        roleId: this.nowRoleId,
        pageSize,
        pageNum: currentPage,
      })
        .then((res) => {
          const { msg, code, data } = res || {};
          this.loading = false;
          if (code === 200) {
            this.tableData = data?.list || [];
            this.total = data.total;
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
    goNext(row) {
      if ([1, 2, "1", "2"].includes(this.roleGrade)) {
        this.$router.push({
          path: "/nomenubackend/sxrwxq",
          query: {
            trainingId: row.trainingId || row.id,
          },
        });
      } else if ([4, "4"].includes(this.roleGrade)) {
        this.$router.push({
          path: "/sxrwjl/sxrwjlPersonDeatils",
          query: {
            userId: this.userId,
            topicId: row.id,
            trainingId: row.trainingId,
          },
        });
      }
      return;
      this.$router.push({
        path: "/sxrwjl/sxrwjlPersonDeatils",
        query: {
          userId: this.userId,
          topicId: row.id,
          trainingId: row.trainingId,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.roles-management {
  padding: 0 20px 16px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 16px;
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
  ::v-deep .el-table {
    max-height: unset !important;
  }
}
</style>
