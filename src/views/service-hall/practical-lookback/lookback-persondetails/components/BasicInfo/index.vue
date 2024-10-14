<template>
  <div class="basicInfo">
    <CardTitle title="信息"></CardTitle>
    <div class="container">
      <div class="innercon" v-for="ele in basicInfo" :key="ele.key">
        <div v-if="Array.isArray(ele)" class="inlineItems">
          <div v-for="v in ele" :key="v.key" class="itemCon">
            <!-- <span class="cuber"></span> -->
            <span class="label">{{ v.label }}:</span>
            <span class="text"
              >{{
                v.key == "startTime"
                  ? formatTime(userTopicVo[v.key])
                  : userTopicVo[v.key] || "-"
              }}<span v-if="v.key == 'adviceTime' || v.key == 'realTime'"
                >分</span
              ></span
            >
          </div>
        </div>
        <div class="itemCon" v-else>
          <!-- <span class="cuber"></span> -->
          <span class="label">{{ ele.label }}:</span>
          <span class="text">{{ userTopicVo[ele.key] || "-" }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { BASICINFO } from "./data";
import dayjs from "dayjs";

export default {
  name: "",
  components: { CardTitle },
  props: {
    infos: {},
  },
  data() {
    return { basicInfo: BASICINFO };
  },
  watch: {},
  computed: {
    userTopicVo() {
      // return this.infos.userTopicVo || {};
      console.log(this.infos);
      return this.infos || {};
    },
  },

  methods: {
    formatTime(time) {
      const _time = time ? dayjs(time).format("YYYY-MM-DD HH:mm") : "-";
      return _time;
    },
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.basicInfo {
  // width: 48%;
  .container {
    height: 215px;
    // display: flex;
    border: 1px solid #4fc1b0;
    min-width: 408px;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding: 12px 20px;
    padding-top: 30px;
    padding-left: 30px;
    overflow: auto;
    .innercon {
      display: flex;
      line-height: 24px;
      padding-bottom: 10px;
      align-items: center;
      .inlineItems {
        width: 100%;
        display: flex;
        .itemCon {
          width: calc(50% - 16px);
        }
      }

      .itemCon {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: baseline;
      }
      .cuber {
        display: block;
        width: 8px;
        height: 8px;
        background: #4fc1b0;
        margin-right: 6px;
      }
      .label {
        position: relative;
        margin-right: 10px;
        white-space: nowrap;
        &::before {
          position: absolute;
          content: ' ';
          display: block;
          width: 8px;
          height: 8px;
          background: #4fc1b0;
          top: calc(50% - 4px);
          left: -14px;
        }
      }
      .text {
        font-weight: 400;
        word-break: break-all;
      }
    }
  }
  ::v-deep .el-descriptions__body {
  }
}
</style>
