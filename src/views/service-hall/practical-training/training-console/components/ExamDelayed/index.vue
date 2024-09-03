<template>
  <div class="modal">
    <el-dialog
      :title="title"
      :visible="visiable"
      width="70%"
      :before-close="handleClose"
      custom-class="creatPop"
    >
      <div class="title">
        <div>
          <span>课题{{ rowInfo.topicIndex }}: </span>
          <span>{{ rowInfo.name }} </span>
        </div>
      </div>
      <el-table
        :data="tableData"
        style="width: 100%"
        @selection-change="handleSelectionChange"
        row-key="id"
        ref="multipleTable"
      >
        <el-table-column
          type="selection"
          width="55"
          :selectable="selectableFunc"
        >
        </el-table-column>
        <el-table-column
          v-for="(column, idx) in tableFileds"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
        >
        </el-table-column>
        <el-table-column label="开始时间" prop="dataTime">
          <template slot-scope="scope">
          {{ formatTimee(scope.row.dataTime)||"-" }}
          </template>
        </el-table-column>
        <el-table-column label="结束时间" prop="endTime" width="250">
          <template slot-scope="scope">
            <el-date-picker
                v-model="scope.row.endTime"
                type="datetime"
                placeholder="请选择时间"
                value-format="yyyy-MM-dd HH:mm:ss"
                format="yyyy-MM-dd HH:mm"
            >
            </el-date-picker>
          </template>
        </el-table-column>
      </el-table>

      <span slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          :disabled="!this.selection.length"
          @click="submit"
          >确定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { tableFileds } from "./data";
import { setTaskTime, formatTimee } from "@/utils/index";
import _ from "lodash";
export default {
    name: "ExamDelayed",
    components: {
    },
    props: {
        visiable: {
            type: Boolean,
        },
        curRow: { type: Object },
    },
    data() {
        return {
        formatTimee,
        tableFileds,
        title: "延时设置",
        disabledBtn: true,
        rowInfo: {},
        selection: [],
        envDialogVisible: false,
        selectPersonnel: {},
        basicData: {},
        };
    },
    computed: {
        tableData() {
            // 过滤考生状态为考试中的数据
            return _.cloneDeep(this.rowInfo?.tbTraineesDtos || []).filter(v => v.joinStatus && v.joinStatus == 1)
        }
    },
    methods: {
        initData() {
            this.rowInfo = this.curRow;
        },
        handleSelectionChange(val) {
            this.selection = val;
        },

        selectableFunc(row) {
            //   if (row.joinStatus == 2 || row.joinStatus == 1) {
            //     return 0;
            //   }
            return 1;
        },
        handleSetEnv(row) {
            this.selectPersonnel = row;
            this.envDialogVisible = true;
        },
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
        handleClose() {
            this.$emit("close", false);
        },

        submit() {
            if (this.selection.length) {
                const data = [...this.selection];
                this.$emit("submitForm", data);
            }
        },
    },
    created() {
        this.initData();
    },
};
</script>

<style lang="scss" scoped>
.modal {
  .creatPop {
    .title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      // font-size: 14px;
      margin-bottom: 20px;
      span {
        font-size: 16px;
        font-weight: 600;
      }
    }
  }
}

.btn {
  height: 28px;
}
</style>
