<template>
  <div class="taskInfo">
    <div class="btns">
      <el-row>
        <el-button type="primary" @click="handleSetPerson(scope.row)"
          >生成试卷</el-button
        >
        <el-button
          :disabled="!selectionRows.length"
          type="primary"
          @click="handleExam(selectionRows)"
          >开始实训</el-button
        >
        <el-button disabled type="primary">结束实训</el-button>
        <el-button disabled type="primary">评分台</el-button>
        <el-button disabled type="primary">评分明细</el-button>
      </el-row>
    </div>
    <CardTitle title="活动配置"></CardTitle>
    <div class="activitycon">
      <el-table
        @selection-change="handleSelectionChange"
        :show-header="false"
        :data="tableData"
        style="width: 100%"
        row-key="id"
      >
        <el-table-column type="selection" width="55"> </el-table-column>

        <el-table-column prop="" type="expand">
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
        <!-- <el-table-column
          v-for="(column, idx) in tableFileds"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
        >
        </el-table-column> -->

        <el-table-column width="360" label="课题" prop="name"
          ><template slot-scope="scope">
            <span>课题{{ numToChinese(scope.$index) }}：</span>
            {{ scope.row.id }}
          </template>
        </el-table-column>

        <el-table-column width="360" label="参训人员" prop="name"
          ><template slot-scope="scope">
            <div class="innercell">
              <div class="left">
                <span>参训人员：</span>
                <span class="num"> {{ scope.row.id }}人</span>
              </div>
              <div class="right">
                <span>参与人员：</span>
                <span class="num"> {{ scope.row.id }}人</span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column width="180" label="btn" prop="name"
          ><template slot-scope="scope">
            <el-button
              type="primary"
              size="small"
              @click="handleSetPerson(scope.row, scope.$index)"
              >配置</el-button
            >
          </template>
        </el-table-column>

        <el-table-column width="180" label="评委" prop="name"
          ><template slot-scope="scope">
            <span>评委:</span>
            <span class="num"> {{ scope.row.id }}人</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <ExamConfig
      @close="closePop"
      :dataList="selectionRows"
      :visiable="visiable"
    ></ExamConfig>

    <PersonConfig
      @close="closePersonPop"
      :visiable="personVisiable"
      :curRow="curRow"

      @submitForm="updataPersons"
    ></PersonConfig>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import ExamConfig from "../ExamConfig";
import PersonConfig from "../PersonConfig";
import { tableFileds } from "./data";

export default {
  name: "",
  components: { CardTitle, ExamConfig, PersonConfig },
  props: {},
  data() {
    return {
      visiable: false,
      personVisiable: false,
      tableFileds: tableFileds,
      tableData: [
        {
          id: "12",
          name: "好滋好",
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
          id: "12",
          name: "好滋",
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
          id: "12",
          name: "好滋好味",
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
          id: "129",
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
      selectionRows: [],
      curRow: {},
    };
  },

  watch: {},
  methods: {
    handleSelectionChange(val) {
      this.selectionRows = val;
    },
    handleExam(selectedRows) {
      this.visiable = true;
    },
    handleSetPerson(row, idx) {
      this.personVisiable = true;
      this.curRow = { ...row, topicIndex: this.numToChinese(idx) };
    },
    closePop() {
      this.visiable = false;
    },
    closePersonPop() {
      this.personVisiable = false;
    },

    updataPersons(){},
    numToChinese(num) {
      const chineseNumbers = [
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "七",
        "八",
        "九",
        "十",
      ];
      return chineseNumbers[num];
    },
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.taskInfo {
  .btns {
    margin-bottom: 20px;
    text-align: right;
  }
}

.activitycon {
  padding: 20px 0;
  display: flex;
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  padding-bottom: 48px;

  .innertable {
    margin-left: 112px;
  }

  .el-button {
    height: 28px;
  }
  .innercell {
    width: 100% !important;
    display: flex;

    .left {
      width: 40%;
    }
    .right {
      width: 50%;
    }
  }

  .num {
    font-weight: 400;
    color: rgba(9, 178, 142, 0.9);
  }
}
</style>
