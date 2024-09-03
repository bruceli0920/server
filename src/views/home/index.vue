<template>
  <div class="box">
    <img src="~@/assets/image/home-banner.png" alt style="width: 100%; height: 100%" />

    <!-- <navbar /> -->
    <!-- <el-carousel class="carousel">
      <el-carousel-item v-for="(item, index) in photoList" :key="index">
        <img :src="item.image" alt style="width: 100%; height: 100%" />
      </el-carousel-item>
    </el-carousel> -->
    <!-- <div class="activity">
      <div class="left">
        <div class="title">实训活动</div>
        <div class="more" @click="handleClickMore">more>>></div>
        <div class="activity-list-content">
          <div
            v-for="(item, index) in lists.slice(0,5)"
            :key="index"
            class="list-item"
            @click="handleClickDetail(item)"
          >
            <div class="item-content">{{ item.trainingName }}</div>
            <div class="item-content">
              组织单位：{{ item.trainingUnitName }}
            </div>
            <div class="item-time">
              活动时间：{{ formatTime(item.startTime) }}至{{
                formatTime(item.endTime)
              }}
            </div>
          </div>
        </div>
      </div>
      <div class="right">
        <div class="title">活动咨询</div>
        <div class="phone_box">
          <div>联系方式： 1626526985</div>
          <div>邮箱： 1561946@sgepri.com</div>
        </div>
      </div>
    </div>
    <div class="activity_type">
      <div class="title">活动类型</div>
      <div style="display: flex; justify-content: space-between">
        <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
          <el-tab-pane
            :label="item.name"
            :name="item.index"
            v-for="(item, index) in tabsList"
            :key="index"
          >
            <div class="tab_content">
              <div class="img">
                <img :src="item.image" alt />
              </div>
              <div class="right">
                <div>
                  <span class="text">【服务描述】</span>
                  <div>{{ item.description }}</div>
                </div>
                <div>
                  <span class="text">【服务方式】</span>
                </div>
                <div>1、{{ item.contentOne }}</div>
                <div>2、{{ item.contentTwo }}</div>
                <div v-if="item.yuan">
                  <span class="text">预案：</span>{{ item.yuan }}
                </div>
                <div></div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div> -->
  </div>
</template>

<script>
import { navbar } from "@/layout/components";
import { listTrainessApi } from "@/api/home";
import dayjs from "dayjs";
export default {
  components: {
    navbar,
  },
  data() {
    return {
      activeName: "first",
      tabsList: [
        {
          val: 1,
          name: "实操培训",
          index: "first",
          description: "提供云平台各种组件的使用培训与平台运维实验培训",
          contentOne:
            "计划性培训，进行主动式服务，如版本升级之后进行全网的培训或技术学院培训",
          contentTwo:
            "响应式培训，需先建立科目清单，之后各单位基于科目清单中的题目去选择，进行针对性的培训",
          image: require("@/assets/image/scpx.png"),
        },
        {
          val: 2,
          name: "故障演练",
          index: "second",
          description: "提供全网历史与新生故障演练课题及环境",
          contentOne: "梳理国网云历史经典故障与国网新生故障形成课题进行演练",
          contentTwo:
            "梳理公有云厂商历史典型故障，与新发重大影响故障形成课题进行演练",
          yuan: "对云平台各项应急演练预案进行验证",
          image: require("@/assets/image/gzyl.png"),
        },
        {
          val: 3,
          name: "技能比武",
          index: "third",
          description: "支撑国网公司举办的各种云技能比武活动",
          contentOne: "省公司侧采用租借环境的模式进行比武",
          contentTwo: "支撑全网级别比武",
          image: require("@/assets/image/jnbw.png"),
        },
        {
          val: 4,
          name: "检修验证",
          index: "fourth",
          description:
            "支撑总部组织的云平台大规模版本升级或核心组件升级的验证工作",
          contentOne: "提供大范围组件升级",
          contentTwo: "核心重点组件升级",
          image: require("@/assets/image/jxyz.png"),
        },
      ],
      photoList: [
        {
          // image: require("@/assets/image/1.png"),
        },
        {
          // image: require("@/assets/image/2.png"),
        },
        {
          // image: require("@/assets/image/3.png"),
        },
      ],
      lists: [],
    };
  },
  created() {
    // this.getActivityList();
  },
  methods: {
    getActivityList() {
      this.lists = [
        // {
        //   trainingName: "技术中心开展的交换系统实操培训在保障中取得实效",
        //   trainingUnitName: "南瑞信通",
        //   startTime: "2024-04-17",
        //   endTime: "2024-04-20",
        // },
      ];
      const params = {
        trainingStatus: "",
        trainingUnitCode: "",
        trainingName: "",
        pageNum: 1,
        pageSize: 10,
      };
      listTrainessApi(params)
        .then((res) => {
          if (res.code == 200) {
            this.lists = (res.data?.list || []).map((v) => {
              const releaseTime = dayjs(v.createTime).format("YYYY-MM-DD");
              return { ...v, releaseTime };
            });
          }
        })
        .catch((err) => {
          console.error(err, "00000000000000");
        });
    },
    handleClick(tab, event) {
      // this.$router.push({
      //   path: "/activitylist",
      // });
    },
    handleClickMore() {
      this.$router.push({
        path: "/activitylist",
      });
    },
    handleClickDetail(item) {
      this.$router.push({
        path: "/activitydetail",
        query: {
          id: item.id || "123",
        },
      });
    },
    formatTime(timeStamp) {
      return dayjs(timeStamp).format("YYYY-MM-DD");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "~@/styles/variables.scss";
.box {
  width: 100%;
  height: 100%;
  // overflow: auto;
  .carousel {
    height: 570px;
    ::v-deep .el-carousel__container {
      height: 570px;
    }
    ::v-deep .el-carousel__button {
      // width: 135px;
      // height: 9px;
    }
    ::v-deep .el-carousel__arrow {
      background-color: rgba(31, 45, 61, 2.11);
    }
  }
  .activity {
    display: flex;
    justify-content: space-between;
    padding: 20px 90px;
    .right {
      width: 35%;
    }
    .left {
      width: 65%;
      margin-right: 50px;
    }
    .title {
      font-family: "Arial Negreta", "Arial Normal", "Arial", sans-serif;
      font-weight: 700;
      font-style: normal;
      font-size: 26px;
      color: #333333;
    }
    .more {
      font-family: 微软雅黑, sans-serif;
      font-weight: 400;
      font-style: normal;
      font-size: 18px;
      color: rgb(0, 191, 191);
      text-align: right;
      line-height: 20px;
      cursor: pointer;
    }
    .activity-list-content {
      flex: 1;
      overflow: auto;
      .list-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px dashed #dcdfe6;
        height: 65px;
        margin-left: 28px;
        margin-right: 28px;
        color: #333333;
        font-size: 16px;
        position: relative;
        cursor: pointer;
        &::before {
          content: " ";
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          background-color: #09b28e;
        }
        .item-content {
          margin-left: 28px;
          width: 30%;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
        .item-time {
          white-space: nowrap;
        }
      }
    }
    .phone_box {
      margin: 30px 0px;
      padding: 50px 50px 30px 20px;
      border-width: 1px;
      border-style: solid;
      border-color: rgba(69, 66, 66, 0.1);
      height: 320px;
      div {
        font-family: "微软雅黑", sans-serif;
        font-weight: 400;
        font-style: normal;
        font-size: 14px;
        color: #666666;
        text-align: left;
        line-height: 20px;
        margin: 50px 20px;
      }
    }
  }
  .activity_type {
    .title {
      font-family: "Arial Negreta", "Arial Normal", "Arial", sans-serif;
      font-weight: 700;
      font-style: normal;
      font-size: 26px;
      color: #333333;
      text-align: center;
    }
    ::v-deep .el-tabs {
      padding: 20px 90px 0px 90px;
      width: 100%;
    }
    ::v-deep .el-tabs--card > .el-tabs__header {
      text-align: center;
      // border-bottom: none;
    }
    ::v-deep .el-tabs__nav {
      width: 100%;
    }
    ::v-deep .el-tabs__header {
      margin: 0;
    }
    ::v-deep .el-tabs__item {
      width: calc(100% / 4);
      height: 100px;
      line-height: 100px;
      font-family: "微软雅黑 Regular", "微软雅黑", sans-serif;
      font-weight: 400;
      font-style: normal;
      font-size: 28px;
    }
    ::v-deep .el-tabs--card > .el-tabs__header .el-tabs__item.is-active {
      border-bottom-color: #e4e7ed;
      background-color: rgba(79, 193, 176, 1);
      color: #ffff;
    }
    ::v-deep .el-tabs__item:hover {
      color: #303133;
      cursor: pointer;
      background-color: #e4e5e7;
    }
    .tab_content {
      width: 100%;
      display: flex;
      justify-content: center;
      padding: 20px 90px 30px 90px;
      border: 1px solid #e4e7ed;
      border-top: none;
      img {
        width: 305px;
        height: 295px;
        padding-top: 30px;
      }
      .right {
        flex: 1;
        font-size: 22px;
        color: #000000;
        line-height: 29px;
        font-family: "Arial Normal", "Arial", sans-serif;
        font-weight: 400;
        margin: 0px 20px;
        padding: 30px;
        div {
          margin: 20px 0px;
        }
        .text {
          font-weight: 700;
        }
      }
    }
  }
}
</style>
