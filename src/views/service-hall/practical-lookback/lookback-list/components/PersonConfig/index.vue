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
          <span>课题{{ curRow.topicIndex }}：</span>{{ curRow.name }}
        </div>
        <div>
          <el-button type="primary" size="small" @click="handleSetPerson()"
            >配置人员</el-button
          >
        </div>
      </div>
      <el-table
        :data="tableData"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column
          v-for="(column, idx) in tableFileds"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
        >
        </el-table-column>

        <el-table-column width="180" label="操作" prop="name"
          ><template slot-scope="scope">
            <el-button
              type="primary"
              size="small"
              class="btn"
              @click="handleSetEnv(scope.row)"
              >环境配置</el-button
            >
          </template>
        </el-table-column>
      </el-table>

      <span slot="footer" class="dialog-footer">
        <!-- v-loading="submitLoading"
          :disabled="disabledBtn" -->
        <el-button
          v-loading="submitLoading"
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
import { Message } from "element-ui";
import { tableFileds } from "./data";
export default {
  name: "",
  props: {
    visiable: {
      type: Boolean,
    },
    dataList: [],
    curRow: {},
  },
  data() {
    return {
      tableFileds,
      title: "配置人员",
      disabledBtn: true,
      tableData: [{ name: 1 }, { name: 2 }, { name: 2 }],
      selection: [],
      submitLoading: false,
    };
  },

  watch: {
    // "ruleForm.roleName": {
    //   handler(nval) {
    //     if (nval && nval.length) {
    //       this.disabledBtn = false;
    //     } else {
    //       this.disabledBtn = true;
    //     }
    //   },
    // },
    // curRow: {
    //   handler(nval) {
    //     if (nval.roleName) {
    //       this.ruleForm = { roleName: nval.roleName };
    //       const selectedKeys = nval.roleMenuOperateList.map((v) => v.menuId);
    //       this.$nextTick(() => {
    //         this.$refs.tree.setCheckedKeys(selectedKeys);
    //       });
    //     }
    //   },
    //   immediate: true,
    // },
  },

  methods: {
    initData() {},
    handleSelectionChange(val) {
      this.selection = val;
    },
    handleSetEnv(row) {},
    handleSetPerson() {},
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
      if (!this.selection.length) {
        Message.warning("请选择人员");
      }
      const data = [...this.selection];
      this.$emit("submitForm", data);
    },
  },
  mounted() {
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
