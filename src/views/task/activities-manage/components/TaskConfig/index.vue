<template>
  <div class="basicInfo">
    <CardTitle title="活动配置"></CardTitle>

    <div class="activitycon">
      <el-table :show-header="false" :data="tableData" style="width: 100%">
        <el-table-column prop="id" type="expand">
          <template slot-scope="props">
            <el-form label-position="left" class="innertable">
              <el-form-item
                v-for="(item, idx) in props.row.innerData"
                :key="idx"
                label="商品名称"
              >
                <span>{{ idx + 1 }}</span> <span>{{ item.shop }}</span>
              </el-form-item>
            </el-form>
          </template>
        </el-table-column>
        <el-table-column
          v-for="(column, idx) in tableFileds"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
        >
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { tableFileds } from "./data";

export default {
  name: "",
  components: { CardTitle },
  props: {
    curRow: {},
  },
  data() {
    return {
      tableFileds: tableFileds,
      tableData: [
        {
          id: "12987122",
          name: "好滋好味鸡蛋仔",
          category: "江浙小吃、小吃零食",
          desc: "荷兰优质淡奶，奶香浓而不腻",
          address: "上海市普陀区真北路",
          shop: "王小虎夫妻店",
          shopId: "10333",
          innerData: [
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
          ],
        },
        {
          id: "12987123",
          name: "好滋好味鸡蛋仔",
          category: "江浙小吃、小吃零食",
          desc: "荷兰优质淡奶，奶香浓而不腻",
          address: "上海市普陀区真北路",
          shop: "王小虎夫妻店",
          shopId: "10333",
          innerData: [
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
          ],
        },
        {
          id: "12987125",
          name: "好滋好味鸡蛋仔",
          category: "江浙小吃、小吃零食",
          desc: "荷兰优质淡奶，奶香浓而不腻",
          address: "上海市普陀区真北路",
          shop: "王小虎夫妻店",
          shopId: "10333",
          innerData: [
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
          ],
        },
        {
          id: "12987126",
          name: "好滋好味鸡蛋仔",
          category: "江浙小吃、小吃零食",
          desc: "荷兰优质淡奶，奶香浓而不腻",
          address: "上海市普陀区真北路",
          shop: "王小虎夫妻店",
          shopId: "10333",
          innerData: [
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
            { shop: "王小虎夫妻店" },
          ],
        },
      ],
    };
  },

  watch: {},
  methods: {},
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  .activitycon {
    padding: 20px 0;
    display: flex;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding-bottom: 48px;

    .innertable {
      margin-left: 60px;
    }
  }
  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    padding-top: 32px !important;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
}
</style>
