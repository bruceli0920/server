<template>
  <div class="resourceInfo">
    <CardTitle title="账号信息"></CardTitle>
    <div class="container">
      <div v-if="activeName">
        <el-tabs
          v-model="activeName"
          @tab-click="handleClick"
          style="height: 154px"
        >
          <el-tab-pane
            v-for="ele in topicResourcsVoList"
            :key="ele.id"
            :name="`${ele.id}`"
            :label="ele.categoryName"
          >
            <div
              class="innercon"
              v-for="(item, idx) in basicInfo"
              :key="`${idx}`"
            >
              <!-- <span class="cuber"></span> -->
              <span class="label">{{ item.label }}:</span>
              <span class="text">{{ ele.resoursVo[item.key] || "-" }}</span>
            </div>
            <div v-if="ele.resoursVo.extendedInformation" class="others">
              <div
                v-for="(item, idx) in JSON.parse(
                  ele['resoursVo']['extendedInformation']
                )"
                :key="idx"
                class="left"
              >
                <div class="innerleft" v-if="item.name">
                  <!-- <span class="cuber"></span> -->
                  <span class="label">{{ item.name }}:</span>
                  <span class="text">{{ item.value || "-" }}</span>
                </div>
                <!-- <div class="left">
                  <span class="cuber"></span>
                  <span class="label">扩展值:</span>
                  <span class="text">{{ item.value || "-" }}</span>
                </div> -->
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
import { BASICINFO } from "./data";

export default {
  name: "",
  components: { CardTitle },
  props: {
    infos: {},
  },
  data() {
    return {
      basicInfo: BASICINFO,
      activeName: this.infos.topicResoursVoList?.[0]?.id + "",
    };
  },
  watch: {
    infos: {
      handler(nval) {
        // console.log(nval.topicResoursVoList?.[0]?.id + "");
        this.activeName = nval.topicResoursVoList?.[0]?.id + "";
      },
      immediate: true,
      deep: true,
    },
  },
  computed: {
    topicResourcsVoList() {
      // console.log("1", this.infos.topicResoursVoList?.[0]?.id);
      this.activeName = this.infos.topicResoursVoList?.[0]?.id + "";
      return this.infos.topicResoursVoList || [];
    },
  },

  methods: {
    handleClick() {},
  },
  mounted() {
    // console.log("0", this.infos.topicResoursVoList?.[0]?.id);
    this.activeName = this.infos.topicResoursVoList?.[0]?.id + "";
  },
};
</script>

<style lang="scss" scoped>
.resourceInfo {
  width: 48%;
  .container {
    // display: flex;
    border: 1px solid #4fc1b0;

    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding: 12px 20px;
    padding-right: 0;
    .innercon {
      display: flex;
      line-height: 24px;
      padding-bottom: 10px;
      align-items: baseline;
    }

    .others {
      width: 100%;
      display: flex;

      line-height: 24px;

      .left {
        width: 42%;
        display: flex;
        align-items: center;
        .innerleft {
          padding-bottom: 10px;
          width: 100%;
          display: flex;
          align-items: baseline;
        }
      }
    }

    .cuber {
      display: block;
      width: 8px;
      height: 8px;
      background: #4fc1b0;
      margin-right: 6px;
    }
    .label {
      margin-right: 10px;
      position: relative;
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
      word-break: break-word;
    }
  }
  // ::v-deep .el-tabs {
  //   overflow-y: scroll;
  // }

  ::v-deep .el-tabs {
    .el-tabs__content {
      height: calc(154px - 52px);
      overflow-y: auto;
      padding-left: 16px;
    }
  }
}
</style>
