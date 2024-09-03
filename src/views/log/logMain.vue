<template>
  <div>
    <el-table
      :data="tableList"
      style="width: 100%"
      >
      <el-table-column type="index" label="序号" > </el-table-column>

      <el-table-column label="操作人" >
        <template slot-scope="scope">
          <span>{{ scope.row.username }}</span>
        </template>
      </el-table-column>

      <el-table-column label="角色" >
        <template slot-scope="scope">
          <span>{{ scope.row.roleName}}</span>
        </template>
      </el-table-column>

      <el-table-column label="日志类型" >
        <template slot-scope="scope">
          <span :class="{ 'user-type': scope.row.opType == 0 }">{{
           scope.row.opType
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作详情" >
        <template slot-scope="scope">
          <span>{{scope.row.operation}}</span>
        </template>
      </el-table-column>

      <el-table-column label="操作日期" >
        <template slot-scope="scope">
          <span>{{ formatDate(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import { parseTime } from "@/utils/index.js";
import { mapMutations } from "vuex";
export default {
  name: "logMain",

  components: {

  },

  props: {
    tableList: Array,
  },

  data() {
    return {

      }
    
  },

  computed: {
    // 系统状态
    // userType() {
    //   return (status) => {
    //     return status == 1 ? "登录日志" : "创建日志";
    //   };
    // },

    // 格式化时间
    formatDate() {
      return (date) => {
        return parseTime(date);
      };
    },
  },

  watch: {},

  created() {},

  mounted() {

  },

  methods: {
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.user-status {
  color: $successColor;
}

.user-active {
  color: $dangerColor;
}

::v-deep .el-button {
  padding: 0;
}

.user-type {
  color: $weakHintColor;
}

</style>
