<template>
  <div class="basicInfo">
    <CardTitle title="培训手册"></CardTitle>
    <div class="container">
      <el-table :data="tableData" style="width: 100%" row-key="id">
        <el-table-column label="培训手册名称" prop="name"
          ><template slot-scope="scope">
            <!-- <span>课题{{ numToChinese(scope.$index) }}：</span> -->
            {{ scope.row.name }}
          </template>
        </el-table-column>

        <el-table-column width="180" label="操作" prop="name"
          ><template slot-scope="scope">
            <!--  @click="handleDownLoad(scope.row)" -->
            <el-button type="primary" size="small" class="btn"
              ><a href="http://www.baidu.com" download="`${scope.row.name}`"
                >下载</a
              ></el-button
            >
            <!-- <a href="http://www.baidu.com" download="baidu.html">下载</a> -->
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { BASICINFO } from "./data";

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
    userTopicVo() {
      return this.infos.userTopicVo || {};
    },
  },

  methods: {
    handleDownLoad() {},
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  width: 48%;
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
}
</style>
