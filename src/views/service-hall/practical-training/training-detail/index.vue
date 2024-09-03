<template>
  <div class="rootCon">
    <div class="activities-management" v-loading="loading">
      <div class="header">
        <div class="title">
          <div class="titletext">实训服务大厅-实训操作台</div>
        </div>
        <div class="endbtn" @click="handleFinish">
          <CardTitle title="完成培训" borderRadius="20px"></CardTitle>
        </div>

        <div class="title-button" @click="handleBack">
          <i class="el-icon-arrow-left" />返回
        </div>
      </div>
      <div class="infos">
        <BasicInfo :infos="info"></BasicInfo>
        <ResourceInfo :infos="info"></ResourceInfo>
      </div>

      <TrainingHandbook :infos="info"></TrainingHandbook>
    </div>
  </div>
</template>

<script>
import CardTitle from "./components/CardTitle.vue";
import BasicInfo from "./components/BasicInfo/index.vue";
import ResourceInfo from "./components/ResourceInfo/index.vue";

import TrainingHandbook from "./components/TrainingHandbook/index.vue";
import { Message } from "element-ui";
import { mapGetters } from "vuex";
import { queryTrainDetail, completeTrain } from "@/api/console/operation.js";

export default {
  name: "",
  components: {
    CardTitle,
    BasicInfo,
    ResourceInfo,
    TrainingHandbook,
  },

  data() {
    return {
      loading: false,
      info: {}, //页面信息
      bgcolor: "#4fc1b0",
    };
  },
  computed: {
    trainingId() {
      return this.$route.query.trainingId;
    },

    ...mapGetters([
      "userOrgName",
      "userName",
      "nowRoleId",
      "userOrgId",
      "userId",
    ]),
  },

  watch: {
    info: {
      handler(nval) {
        this.$nextTick(() => {
          this.info = nval;
        });
      },
      immediate: true,
      deep: true,
    },
  },

  methods: {
    fetchTrainDetail() {
      this.loading = true;

      const { trainingId, topicId } = this.$route.query;

      if (topicId) {
        queryTrainDetail({
          topicId,
          userId: this.userId,
          trainingId,
        })
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.loading = false;
              this.info = data;
            } else {
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },

    handleFinish() {
      const { topicId } = this.$route.query;
      completeTrain({
        topicId,
        userId: this.userId,
      })
        .then((res) => {
          const { msg, code } = res || {};
          if (code === 200) {
            this.handleBack();
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {});
    },

    handleBack() {
      this.$router.push("/sxfwdt/wdsx/sxczt");
    },
  },
  async created() {
    const res = await this.fetchTrainDetail();
  },
  mounted() {},
  beforeDestroy() {},
};
</script>
<style lang="scss" scoped>
.rootCon {
  height: 100%;
  overflow-y: auto;
}
.activities-management {
  margin: 0 20px;
  padding: 24px;
  background: #fff;

  ::v-deep .basicInfo {
    padding-left: 16px;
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
      width: 10px;
      height: 22px;
      background-color: #09b28e;
    }

    .endbtn {
      cursor: pointer;;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 20px;
      .title {
        border-radius: 20px !important;
      }
    }
    .title {
      margin-left: 20px;
      font-size: 18px;
      display: flex;
      align-items: center;
      // width: 50%;
      .titletext {
        margin-right: 28px;
      }
    }
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }

  .infos {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }
}
</style>
