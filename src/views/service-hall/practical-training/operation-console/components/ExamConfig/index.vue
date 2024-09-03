<template>
  <div class="edit-right">
    <el-dialog
      :title="title"
      :visible="visiable"
      width="70%"
      :before-close="handleClose"
      custom-class="creatPop"
    >
      <el-form
        :model="tableForm"
        :rules="rules"
        ref="tableForm"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-table
          :show-header="false"
          :data="tableForm.tableData"
          style="width: 100%"
        >
          <el-table-column label="考题" prop="name"
            ><template slot-scope="scope">
              <span>课题{{ numToChinese(scope.$index) }}：</span>
              {{ scope.row.name }}
            </template>
          </el-table-column>
          <el-table-column label="课题类型" prop="name"
            ><template slot-scope="scope">
              <span>课题类型：</span>
              {{ scope.row.name }}
            </template>
          </el-table-column>

          <el-table-column width="180" label="参训人员" prop="name"
            ><template slot-scope="scope">
              <span>参训人员：</span>
              {{ scope.row.name }}人
            </template>
          </el-table-column>
          <el-table-column label="" prop="time" width="400">
            <template slot-scope="scope">
              <el-form-item
                label="开始时间："
                :prop="'tableData.' + scope.$index + '.time'"
                :rules="rules.time"
              >
                <el-date-picker
                  v-model="scope.row.time"
                  type="datetime"
                  placeholder="请选择时间"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  format="yyyy-MM-dd HH:mm"
                >
                </el-date-picker>
              </el-form-item>
            </template>
          </el-table-column>
          <!-- <el-table-column width="60" align="right" label="课题类型" prop="">
          </el-table-column> -->
        </el-table>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <!-- v-loading="submitLoading"
          :disabled="disabledBtn" -->
        <el-button type="primary" @click="submit">开始任务</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getMnuTree } from "@/api/roleManage/index";
import { Message } from "element-ui";

export default {
  name: "",
  props: {
    visiable: {
      type: Boolean,
    },
    dataList: [],
  },
  data() {
    return {
      title: "开始考试配置",
      disabledBtn: true,
      tableForm: { tableData: [{ name: 1 }, { name: 2 }, { name: 2 }] },
      rules: {},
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
      this.$refs.creatForm.validate((valid) => {
        if (valid) {
          const data = {
            ...this.ruleForm,
            roleMenuOperateList: this.selectedList,
          };
          this.$emit("submitForm", data);
        }
      });
    },
  },
  mounted() {
    this.initData();
  },
};
</script>

<style lang="scss" scoped>
.edit-right {
  .creatPop {
  }
  .optBtn {
    margin-top: 1px;
  }

  .btns {
    margin: 40px 80px 30px 0px;
    display: flex;
    // justify-content: space-between;
  }
}

::v-deep .el-button {
  padding: 0 40px;
}

::v-deep.el-form-item {
  margin: 0;
}

.lastRow {
  ::v-deep .el-form-item__content {
    padding-top: 10px;
  }
}
</style>
