<template>
  <div class="activities-management" v-loading="loading">
    <div class="header">
      <div class="title">实训活动记录</div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <div class="title-second">活动基本信息</div>
    <div class="basicInfo">
      <div class="row second">
        <div class="left">
          <span>活动名称：</span>{{ activityInfo.trainingName }}
        </div>
      </div>
      <div class="row second">
        <div class="left">
          <span>组织单位：</span>{{ activityInfo.trainingUnitName }}
        </div>
        <div class="left">
          <span>组织人：</span>{{ activityInfo.createName }}
        </div>
        <div class="left">
          <span>创建时间：</span>{{ formatTime(activityInfo.createTime) }}
        </div>
        <div class="left">
          <span>活动时间：</span>{{ setTaskTime(activityInfo) }}
        </div>
      </div>
      <div class="row second">
        <div class="left">
          <span>审批单位：</span>{{ activityInfo.approveUnitName }}
        </div>
        <div class="left"><span>审批人：</span>{{ activityInfo.auditor }}</div>
        <div class="left">
          <span>审批时间：</span>{{ formatTime(activityInfo.auditorTime) }}
        </div>
      </div>
      <div class="third second">
        <div class="left">
          <span>任务简介：</span>
          <div class="text">{{ activityInfo.describes }}</div>
        </div>
      </div>
    </div>
    <div class="title-second">课题信息</div>
    <div class="scbg">
      <div>
        <div v-for="(item, index) in tableData" :key="index" :name="item.id">
          <!-- <template slot="title"> -->
          <div class="title-content">
            <div class="title-content-item">
              {{ `课题${index + 1}：${item.name}` }}
            </div>
            <div class="title-content-item">
              课题分类:{{ item.topicTypeName }}
            </div>
            <div class="title-content-item">云平台:{{ item.platformName }}</div>
            <div class="title-content-item">
              场景类别:{{ item.categoryName }}
            </div>
          </div>
          <!-- </template> -->
          <div class="default-content">
            <!-- 人员-配置信息 -->
            <div class="setting-info">
              <ex-table
                :displayPaping="false"
                :table-fileds="settingTableFileds"
                :data="item.tbTraineesDtos"
                border
              >
                <template #settingSlot="{ row }">
                  <template v-if="row.systemList && row.systemList.length">
                    <div
                      v-for="(settingItem, idx) in row.systemList || []"
                      :key="idx"
                      class="setting-list"
                    >
                      <div>
                        {{ `${settingItem.supportsSystemName || "--"}账号：` }}
                      </div>
                      <div>{{ `${settingItem.accountName || "--"}` }}</div>
                    </div>
                  </template>
                  <div v-else>暂无环境信息</div>
                </template>
                <template #btnSlot="{ row }">
                  <el-button type="text" @click="handleReview(row)"
                    >查看回顾</el-button
                  >
                </template>
              </ex-table>
            </div>
            <!-- 场景-题目信息 -->
            <!-- <div class="topic-title">题目信息</div>
            <div class="topic-info">
              <template v-if="item.sceneVos && item.sceneVos.length">
                <template v-for="(sceneItem, inx) in item.sceneVos">
                  <div class="topic-info-title" :key="inx">
                    <div>{{ `【场景${inx + 1}】：${sceneItem.name}` }}</div>
                    <div style="padding: 0px 6px">
                      场景介绍：{{ sceneItem.describes }}
                    </div>
                  </div>
                  <ex-table
                    :key="sceneItem.id"
                    :displayPaping="false"
                    :table-fileds="getTableFileds(sceneItem)"
                    :data="sceneItem.questionList"
                    max-height="450px"
                  >
                    <template #judgesList="{ row }">
                      <div>{{ row.ratingPersonName || "--" }}</div>
                     
                    </template>
                  </ex-table>
                </template>
              </template>
              <div v-else style="text-align: center; width: 100%">暂无数据</div>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Message } from "element-ui";
import api from "@/api/topic";
import { mapGetters } from "vuex";
import { queryQuestionByScene } from "@/api/task";
import dayjs from "dayjs";

export default {
  name: "",
  data() {
    return {
      loading: false,
      activityInfo: {},
      trainingId: null,
      tableData: [],
      settingTableFileds: [
        { prop: "userName", label: "实训人名称", columnConfig: {} },
        { prop: "userUnit", label: "单位名称", columnConfig: {} },
        { prop: "userPhone", label: "手机号码", columnConfig: {} },
        {
          prop: "userStatusName",
          label: "环境信息",
          columnConfig: {},
          slotName: "settingSlot",
        },
        { prop: "studentScore", label: "分数", columnConfig: {} },
        {
          prop: "",
          label: "操作",
          columnConfig: { width: "160px" },
          slotName: "btnSlot",
        },
      ],
      topicTableFileds: [
        { prop: "title", label: "", columnConfig: {}, align: "left" }, // label为当前场景名称，字段取值题目名称
        {
          prop: "judgesList",
          label: "评委",
          columnConfig: { width: "220px" },
          slotName: "judgesList",
        },
      ],
      //   currentCollapseKey: [],
    };
  },
  mounted() {
    this.initData();
  },
  computed: {
    ...mapGetters(["userId"]),
  },
  methods: {
    initData() {
      this.trainingId = this.$route.query?.trainingId || "";
      api.trainingconfigdetails(this.trainingId).then((res) => {
        this.activityInfo = res.data;
        this.tableData =
          res.data?.topicVos.filter((v) => v.answerSwitch == 1) || []; //answerSwitch==2课题隐藏 1 展示（2-培训 1-考试）
        // 获取题目信息
        const selectCollapse = this.tableData.find((v) => v.id);
        if (selectCollapse && selectCollapse.sceneVos) {
          selectCollapse.sceneVos.forEach((s) => {
            queryQuestionByScene({ sceneId: s.id || "" }).then((res) => {
              this.$set(s, "questionList", res.data || []);
            });
          });
        }
        // if (this.tableData.length) {
        //   this.currentCollapseKey = this.tableData.map((v) => v.id);
        // }
      });
    },
    getTableFileds(sceneItem) {
      const fields = _.cloneDeep(this.topicTableFileds || []).map((v) => {
        if (v.prop === "title") {
          // v.label = sceneItem.name
          v.label = "题目详情";
        }
        return v;
      });
      return fields;
    },
    handleBack() {
      this.$router.push({
        path: "/topic/sxrwjl",
      });
    },
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD HH:mm") : "-";
      return _time;
    },
    setTaskTime(rowInfo) {
      const { row } = rowInfo;
      const startTime = row.startTime
        ? dayjs(row.startTime).format("YYYY-MM-DD HH:mm")
        : "";
      const endTime = row.endTime
        ? dayjs(row.endTime).format("YYYY-MM-DD HH:mm")
        : "";
      return `${startTime} 至 ${endTime}`;
    },

    setTaskTime(data) {
      if (data.createTime && data.endTime) {
        const startTime = data.createTime
          ? dayjs(data.createTime).format("YYYY-MM-DD HH:mm")
          : "";
        const endTime = data.endTime
          ? dayjs(data.endTime).format("YYYY-MM-DD HH:mm")
          : "";
        return `${startTime} 至 ${endTime}`;
      }
      return "--";
    },

    handleReview(item) {
      this.$router.push({
        path: "/sxrwjl/sxrwjlPersonDeatils",
        query: {
          userId: item.userId,
          topicId: item.topicId,
          trainingId: item.trainingId,
        },
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.activities-management {
  height: 100%;
  margin: 0 20px;
  padding: 24px;
  background: #fff;
  overflow-y: auto;
  ::v-deep .basicInfo {
    padding-left: 16px;
  }

  .title {
    font-size: 16px;
    font-weight: 600px;
  }

  .tip {
    margin-top: 20px;
    color: red;
  }
  .header {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    margin-bottom: 24px;
    &::before {
      content: " ";
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 8px;
      height: 22px;
      background-color: #09b28e;
    }
    .title {
      margin-left: 20px;
      font-size: 16px;
    }
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }
  .btns,
  .auditbtns {
    text-align: right;
  }

  ::v-deep .el-descriptions__body {
    // padding: 36px 22px 8px;
    padding-top: 20px;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
  .basicInfo {
    padding: 30px 30px;
    border: 1px solid #09b28e;
    span {
      display: inline-block;
      width: 80px;
      font-weight: 600;
      margin-right: 10px;
    }
    .row {
      margin-bottom: 30px;
    }
    .second,
    .third {
      display: flex;
    }
    .second {
      .left {
        height: 44px;
        line-height: 44px;
        position: relative;
        margin: 0px 25px;
        &::before {
          content: " ";
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%) translateX(-15px);
          width: 10px;
          height: 10px;
          background-color: #09b28e;
        }
        .red {
          font-weight: 400;
        }
      }
    }
    .third {
      align-items: center;
      .left {
        width: 100%;
        display: flex;
        align-items: center;
      }
      span {
        width: 80px;
      }
      .text {
        flex: 1;
        max-height: 100px;
        line-height: 35px;
        overflow-y: scroll;
      }
    }
  }

  .title-second {
    line-height: 30px;
    margin-top: 20px;
    width: 120px;
    text-align: center;
    // margin: 10px 0px;
    font-size: 18px;
    font-size: 16px;
    background-color: #09b28e;
    color: #fff;
    font-weight: 600;
  }
  .scbg {
    padding: 20px 20px;
    // margin-top: 10px;
    border: 1px solid #09b28e;
  }
  .title-content {
    width: 100%;
    height: 50px;
    line-height: 50px;
    background-color: #09b28e;
    display: flex;
    justify-content: space-between;
    padding: 0 16px;
    .title-content-item {
      width: 20%;
    }
  }
  .default-content {
    width: 100%;
    // border-top: 1px solid rgb(228, 228, 228);
    padding: 16px;
    ::v-deep .el-button {
      padding: 0;
    }
    .scene-list {
      padding: 8px 24px;
      display: flex;
      justify-content: space-between;
      border-top: 1px solid rgb(228, 228, 228);
      border-left: 1px solid rgb(228, 228, 228);
      border-right: 1px solid rgb(228, 228, 228);
      background-color: #fafafa;
      margin-top: 16px;
      &:first-child {
        border-top: none;
      }
    }
    .setting-info {
      ::v-deep .el-table td.el-table__cell,
      ::v-deep .el-table th.el-table__cell.is-leaf {
        border-bottom: 1px solid #ebeef5;
        border-right: 1px solid #ebeef5;
        padding: 0;
      }
      ::v-deep .el-table .cell {
        padding: 0;
      }
      .setting-list {
        height: 44px;
        box-sizing: border-box;
        border-bottom: 1px solid #ebeef5;
        display: flex;
        justify-content: center;
        align-items: center;
        &:last-child {
          border-bottom: none;
        }
      }
    }
    .topic-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #d5d2d2;
      padding: 8px 6px;
      margin-top: 16px;
    }
    .topic-info {
      .topic-info-title {
        background-color: #ffffff;
        padding: 8px 16px;
        margin-top: 16px;
        line-height: 22px;
        color: #000;
        font-size: 14px;
      }
      .topic-info-footer {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        ::v-deep .el-button {
          padding: 0 16px;
        }
      }
      ::v-deep .el-table td,
      ::v-deep.el-table th.is-leaf {
        border: 1px solid #ebeef5 !important;
      }
    }
  }
}
</style>
