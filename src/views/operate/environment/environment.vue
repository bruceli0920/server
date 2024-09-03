<template>
  <main-layout>
    <el-table ref="multipleTable" :data="tableData">
      <el-table-column label="标题" width="160">
        <template slot-scope="scope">{{ scope.row.title }}</template>
      </el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="opeContentName"
        label="实验场景"
      />
      <el-table-column
        show-overflow-tooltip
        prop="creatorName"
        label="活动创建人"
      />
      <el-table-column prop="beginTime" label="开始时间" />
      <el-table-column prop="endTime" label="结束时间" />
      <el-table-column prop="bastion_nick" label="分配状态">
        <template slot-scope="scope">
          <div>
            <span class="circle" />
            <span v-if="scope.row.assignmentStatus == 1">
              {{ scope.row.assignmentStatus == 1 ? "未分配" : "" }}
            </span>
            <span v-else-if="scope.row.assignmentStatus == 2">
              {{ scope.row.assignmentStatus == 2 ? "已分配" : "" }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="资源初始化状态" />
      <el-table-column prop="plantform_type" label="操作">
        <template slot-scope="scope">
          <div class="tableClass">
            <el-button
              type="text"
              size="small"
              :disabled="scope.row.assignmentStatus == 2"
              @click="handleClick(scope.row)"
              >分配完成</el-button
            >
          </div>
        </template>
      </el-table-column>
    </el-table>
    <base-pagination
      slot="footer"
      :total="total"
      @changePage="changePage"
      @changeSize="changeSize"
    />
  </main-layout>
</template>
<script>
import mainLayout from "@/components/mainLayout/mainLayout";
import basePagination from "@/components/basePagination/basePagination";
import api from "@/api/environment";
export default {
  name: "Environment",
  components: {
    mainLayout,
    basePagination,
  },
  data() {
    return {
      flag: true,
      tableData: [],
      total: 0,
      searchParams: {
        pageNum: 1,
        pageSize: 10,
      },
    };
  },
  mounted() {
    this.getTableData();
  },
  methods: {
    // 查询表格数据
    async getTableData() {
      const { code, data } = await api.pageTOpeEnviManage(
        this.searchParams.pageNum
      );
      if (code === 200) {
        this.tableData = data.list || [];
        this.total = data.total;
      }
    },
    changeSize() {
      this.getTableData();
    },
    changePage(page) {
      this.searchParams.pageNum = page;
      this.getTableData();
    },
    handleClick(row) {
      row.assignmentStatus = 2;
      // 更新当前数据分配状态
      this.updateTOpeEnviManage(row);
    },
    async updateTOpeEnviManage(val) {
      const { code, msg } = await api.updateTOpeEnviManage(val);
      if (code == 200) {
        this.$message.success(msg);
        this.getTableData();
      }
    },
  },
};
</script>

<style scoped>
.main-box {
  padding-top: 20px !important;
}
</style>
