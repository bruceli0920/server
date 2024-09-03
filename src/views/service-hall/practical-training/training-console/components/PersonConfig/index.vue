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
        <!-- <div>
          <el-button type="primary" size="small" @click="handleSetPerson()"
            >配置人员</el-button
          >
        </div> -->
      </div>
      <el-table
        :data="rowInfo.tbTraineesDtos"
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
        <!-- <el-table-column width="180" label="操作" prop="name"
          ><template slot-scope="scope">
            <el-button
              type="primary"
              size="small"
              class="btn"
              @click="handleSetEnv(scope.row)"
              >环境配置</el-button
            >
          </template>
        </el-table-column> -->
      </el-table>

      <span slot="footer" class="dialog-footer">
        <!-- v-loading="submitLoading"
          :disabled="disabledBtn" -->
        <el-button
          type="primary"
          :disabled="!this.selection.length"
          @click="submit"
          >确定</el-button
        >
      </span>
    </el-dialog>
    <!-- 环境配置窗口 -->
    <!-- <env-config-dialog
          v-if="envDialogVisible"
          v-model="envDialogVisible"
          :modal="true"
          :data="selectPersonnel"
      /> -->
  </div>
</template>

<script>
import { tableFileds } from "./data";
import api from "@/api/console/index.js";
import { setTaskTime, formatTimee } from "@/utils/index";
import EnvConfigDialog from "@/views/task/task-config/components/env-config-dialog.vue";
export default {
  name: "",
  components: {
    EnvConfigDialog,
  },
  props: {
    visiable: {
      type: Boolean,
    },
    // dataList: [],
    curRow: { type: Object },
  },
  data() {
    return {
      formatTimee,
      tableFileds,
      title: "配置人员",
      disabledBtn: true,
      rowInfo: {},
      tableData: [{ name: 1 }, { name: 2 }, { name: 2 }],
      selection: [],
      envDialogVisible: false,
      selectPersonnel: {},
      basicData: {},
    };
  },

  watch: {
    curRow: {
      handler(nval) {
        if (nval) {
          this.rowInfo = nval;
          this.$nextTick(() => {
            nval.tbTraineesDtos.forEach((ele) => {
              if (ele.accountStatus == 1) {
                this.$refs.multipleTable.toggleRowSelection(ele, true);
              }
            });
          });
        }
      },
      immediate: true,
    },
  },

  methods: {
    initData() {
      // this.fetchTraineesList();
    },
    handleSelectionChange(val) {
      this.selection = val;
    },

    selectableFunc(row) {
      if (row.joinStatus == 2 || row.joinStatus == 1) {
        return 0;
      }
      return 1;
    },
    handleSetEnv(row) {
      this.selectPersonnel = row;
      this.envDialogVisible = true;
    },
    // handleSetPerson() {},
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
  mounted() {
    // this.initData();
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
