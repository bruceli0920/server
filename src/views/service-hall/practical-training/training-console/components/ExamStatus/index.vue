<template>
  <div class="taskInfo">
    <el-dialog
      :title="title"
      :visible="visiable"
      width="80%"
      :before-close="handleClose"
      custom-class="creatPop"
      top="3vh"
    >
      <div class="activitycon">
        <el-table
          :show-header="false"
          :data="listDatas"
          style="width: 100%"
          row-key="topicId"
          v-loading="loading"
          :expand-row-keys="expandRowkeys"
          @expand-change="expandChange"
        >
          <el-table-column prop="traineesExamVoList" type="expand">
            <template slot-scope="props">
              <el-table
                :data="props.row.traineesExamVoList"
                style="width: 120%"
                row-key="trainingTopicPracticeId"
                @selection-change="
                  (selections) => {
                    handleSelectionChange(selections, props.row);
                  }
                "
                class="innertable"
              >
                <el-table-column
                  :selectable="selectableFunc"
                  type="selection"
                  width="55"
                >
                </el-table-column>

                <el-table-column
                  v-for="(column, idx) in tableFileds"
                  :key="idx"
                  :label="column.label"
                  :prop="column.prop"
                >
                </el-table-column>
                <el-table-column label="开始时间" prop="trainingStartTime">
                  <template slot-scope="scope"
                    >{{ formatTimee(scope.row.trainingStartTime) }}
                  </template>
                </el-table-column>
                <el-table-column label="进度" prop="schedule">
                  <!-- <template slot-scope="scope"> </template> -->
                </el-table-column>

                
                <el-table-column label="操作">
                  >
                  <template slot-scope="scope">
                    <!-- v-if="props.row.topicTypeId && props.row.topicTypeId === 1" -->
                    <el-button
                      v-if="
                        props.row.topicTypeId && props.row.topicTypeId === 1
                      "
                      class="opt"
                      size="mini"
                      type="text"
                      @click="injectDetail(scope.row)"
                      >注入详情</el-button
                    >
                    <el-button
                      class="opt"
                      size="mini"
                      type="text"
                      @click="goDetail(scope.row)"
                      >观赛详情</el-button
                    >
                  </template>
                </el-table-column>

                >
              </el-table>
            </template>
          </el-table-column>

          <el-table-column width="360" label="课题" prop="name"
            ><template slot-scope="scope">
              <span>课题{{ numToChinese(scope.$index) }}：</span>
              {{ scope.row.topicName }}
            </template>
          </el-table-column>

          <el-table-column width="280" label="预计用时" prop="name"
            ><template slot-scope="scope">
              <span>预计用时:</span>
              <span class="num"> {{ scope.row.totalTime }}分</span>
            </template>
          </el-table-column>

          <el-table-column width="380" label="btn" prop="name"
            ><template slot-scope="scope">
              <el-button
                :loading="endLoading"
                :disabled="
                  !selectionObjs[scope.row.topicId] ||
                  (selectionObjs[scope.row.topicId] &&
                    selectionObjs[scope.row.topicId].length <= 0)
                "
                type="primary"
                size="small"
                @click="handleEndExam(scope.row, scope.$index)"
                >结束考试</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- @on-close="handleCloseView" -->
      <view-court-detail
        v-if="viewCourtDetailVisible"
        :data="selectRowData"
        v-model="viewCourtDetailVisible"
      />
      <view-inject-detail
        v-if="viewInjectDetailVisible"
        :data="selectRowData"
        v-model="viewInjectDetailVisible"
      />
    </el-dialog>
  </div>
</template>

<script>
import { Message } from "element-ui";
import { tableFileds } from "./data";

import ViewCourtDetail from "@/views/components/view-court-detail";
import ViewInjectDetail from "@/views/components/view-inject-detail";
import {
  fetchtrainingstatuslist,
  updateTraineesStatus,
} from "@/api/console/operation.js";
import { mapGetters } from "vuex";

import { formatTimee } from "@/utils/index";
export default {
  name: "",
  components: { ViewCourtDetail, ViewInjectDetail },
  props: {
    visiable: { type: Boolean, default: false },
    list: {
      type: Array,
      default: () => [],
    },
    trainingId: {
      type: Number,
    },
    trainingInfo: {
      type: Object,
      default: () => {},
    },
  },

  computed: {
    id() {
      return this.$route.query.id;
    },
    ...mapGetters(["userOrgName", "userName", "nowRoleId", "userOrgId"]),
  },
  data() {
    return {
      formatTimee,
      title: "实训状态",
      loading: false,
      expandRowkeys: [],

      listDatas: [],
      selectionObjs: {},

      tableFileds: tableFileds,
      endLoading: false,

      // 详情页

      viewCourtDetailVisible: false,
      selectRowData: {},
      viewInjectDetailVisible: false,
      // tableData: [
      //   {
      //     id: "12",
      //     name: "好滋好",
      //     innerData: [{ shop: "王小虎夫妻店" }],
      //   },
      // ],
    };
  },

  watch: {
    list: {
      handler(nval) {},
      immediate: true,
    },
  },

  methods: {
    selectableFunc(row) {
      if (row.optional) {
        return 1;
      } else {
        return 0;
      }
    },
    getStatusList() {
      this.loading = true;
      const params = {
        trainingId: this.trainingId,
        topicTraineesParams: this.list?.map((v) => {
          return { topicId: v.id };
        }),
      };

      fetchtrainingstatuslist(params)
        .then((res) => {
          this.loading = false;
          // console.log(res);
          const { code, status, data } = res;

          if (code === 200) {
            this.listDatas = data;
            this.expandRowkeys = [data?.[0].topicId];
            // this.personVisiable = false;
            // this.$emit("updataInfos", this.activityInfo.id);
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {
          this.loading = false;
        })
        .finally(() => {
          this.loading = false;
        });
    },

    expandChange(row, expandRowkeys) {
      const keys = expandRowkeys?.map((ele) => ele.topicId);

      this.expandRowkeys = keys;
    },
    handleClose() {
      this.$emit("close");
    },
    handleSelectionChange(selection, row) {
      // console.log(selection);
      const _trainingTopicPracticeIds = selection?.map(
        (v) => v.trainingTopicPracticeId
      );

      const key = row.topicId;
      this.selectionObjs = {
        ...this.selectionObjs,
        [key]: _trainingTopicPracticeIds,
      };
    },

    goDetail(row) {
      this.viewCourtDetailVisible = true;
      this.selectRowData = {
        ...row,
        trainingId: this.trainingId,
        trainingName: this.trainingInfo?.trainingName || "",
      };
    },
    // 查看注入详情
    injectDetail(row) {
      this.viewInjectDetailVisible = true;
      this.selectRowData = {
        ...row,
        trainingId: this.trainingId,
        trainingName: this.trainingInfo?.trainingName || "",
      };
    },
    handleEndExam(row, idx) {
      // console.log(row, idx);
      // const idsTring = data?.map((v) => v.userId)?.join(",");
      this.endLoading = true;

      // const params = {
      //   trainingTopicPracticeIds: this.selectionObjs[row.topicId],
      // };

      const trainingTopicPracticeIds = this.selectionObjs[row.topicId];
      updateTraineesStatus(trainingTopicPracticeIds)
        .then((res) => {
          const { msg, code, data } = res || {};
          this.endLoading = false;

          if (code === 200) {
            Message.success(msg || "已结束考试");
            this.getStatusList();
            // this.personVisiable = false;
            // this.$emit("updataInfos", this.activityInfo.id);
          } else {
            Message.warning(msg);
            this.endLoading = false;
          }
        })
        .catch((err) => {
          this.loading = false;
        });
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

    //
  },
  mounted() {
    this.getStatusList();
  },
};
</script>

<style lang="scss" scoped>
::v-deep .test-paper-dialog {
  .el-dialog__body {
    height: calc(100% - 56px);
    background-color: #f1f8ff;
    overflow: auto;
  }
}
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
    margin-left: 52px;
  }

  .el-button {
    height: 28px;
  }
  .innercell {
    .left {
    }
  }

  .num {
    font-weight: 400;
    color: rgba(9, 178, 142, 0.9);
  }

  .opt {
    padding: 0 !important;
  }
}
</style>
