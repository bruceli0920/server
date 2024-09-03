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
          <!-- <span>课题{{ rowInfo.topicIndex }}: </span>
          <span>{{ rowInfo.userName }} </span> -->
          <span>实训人姓名: </span>
          <span class="name">{{ rowInfo.userName || "--" }} </span>
        </div>
        <!-- <div>
          <el-button type="primary" size="small" @click="handleSetPerson()"
            >配置人员</el-button
          >
        </div> -->
      </div>
      <el-table
        :data="tableData"
        style="width: 100%"
        row-key="id"
        ref="multipleTable"
      >
        <!-- <el-table-column
          type="selection"
          width="55"
          :selectable="selectableFunc"
        >
        </el-table-column> -->
        <el-table-column
          v-for="(column, idx) in tableFileds"
          :key="idx"
          :label="column.label"
          :prop="column.prop"
        >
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

      <div class="tip">
        【提示】若需要修改环境配置信息，请到活动配置信息页面进行修改。
      </div>

      <span slot="footer" class="dialog-footer">
        <!-- v-loading="submitLoading"
          :disabled="disabledBtn" -->

        <!-- :disabled="!this.selection.length" -->
        <el-button type="primary" @click="handleClose">关闭</el-button>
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
import { selectSupports } from "@/api/task/index.js";
import EnvConfigDialog from "@/views/task/task-config/components/env-config-dialog.vue";
import { mapGetters } from "vuex";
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

  computed: {
    ...mapGetters(["userOrgName", "userName", "nowRoleId", "userOrgId"]),
  },
  data() {
    return {
      tableFileds,
      title: "环境配置信息",
      disabledBtn: true,
      rowInfo: {},
      tableData: [],
      // selection: [],
      // envDialogVisible: false,
      // selectPersonnel: {},
      // basicData: {},
    };
  },

  watch: {
    curRow: {
      handler(nval, oval) {
        if (nval?.userId !== oval?.userId) {
          this.rowInfo = nval;
        }
      },
      immediate: true,
    },
  },

  methods: {
    initData() {
      this.fetchSelectSupports();
    },

    async fetchSelectSupports() {
      // trainingId   topicId  userId
      const params = {
        trainingId: this.rowInfo.trainingId,
        userId: this.rowInfo.userId,
        topicId: this.rowInfo.topicId,
      };

      const res = await selectSupports(params);
      if (res.code == 200) {
        this.tableData = res?.data || [];
      } else {
        Message.warning(res.msg);
      }
    },

    // handleSelectionChange(val) {
    //   console.log(val, "val----");
    //   this.selection = val;
    // },

    // selectableFunc(row) {
    //   if (row.accountStatus == 2) {
    //     return 0;
    //   }
    //   return 1;
    // },
    // handleSetEnv(row) {
    //   console.log(row, "tttttttttyyyyyyyyyyyyyyyy");
    //   this.selectPersonnel = row;
    //   this.envDialogVisible = true;
    // },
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

    // submit() {
    //   if (this.selection.length) {
    //     const data = [...this.selection];
    //     this.$emit("submitForm", data);
    //   }
    // },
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
        // font-weight: 400;
      }

      .name {
        font-weight: 600;
      }
    }
  }
}

.btn {
  height: 28px;
}

.tip {
  margin-top: 24px;
  color: red;
}
</style>
