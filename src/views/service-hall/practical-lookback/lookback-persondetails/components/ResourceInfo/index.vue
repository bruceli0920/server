<template>
  <div class="resourceInfo">
    <CardTitle title="课题资源配置"></CardTitle>
    <div class="container">
      <div v-if="activeName" class="container-main">
        <!--  type="card" -->
        <el-tabs
          v-model="activeName"
          @tab-click="handleClick"
        >
          <el-tab-pane
            v-for="ele in resoursVoList"
            :key="`${ele.id}`"
            :name="`${ele.id}`"
            :label="ele.categoryName"
          >
            <div class="wrapper">
              <!-- <div
                class="innercon"
                v-for="(item, idx) in basicInfo"
                :key="`${idx}`"
              >
                <span class="cuber"></span>
                <span class="label">{{ item.label }}:</span>
                <span class="text">{{ ele.resoursVo[item.key] || "-" }}</span>
              </div> -->

              <div
                class="innercon"
                v-for="(item, idx) in basicInfo"
                :key="`${idx}`"
              >
                <!-- <span class="cuber"></span> -->
                <span class="label">{{ item.label }}:</span>
                <span class="text">{{ ele.resoursVo[item.key] || "-" }}</span>
              </div>
              <div
                v-if="
                  ele.resoursVo.extendedInformation &&
                  ele.resoursVo.extendedInformation.length
                "
                class="others"
              >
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
      activeName: this.infos.topicResourceVoList?.[0]?.id + "",
    };
  },
  watch: {
    infos: {
      handler(nval) {
        this.activeName = nval.topicResourceVoList?.[0]?.id + "";
      },
      immediate: true,
      deep: true,
    },
  },
  computed: {
    resoursVoList() {
      this.activeName = this.infos.topicResourceVoList?.[0]?.id + "";
      return this.infos.topicResourceVoList || [];
    },
  },

  methods: {
    handleClick(tab, event) {
    },
  },
  mounted() {
    this.activeName = this.infos.topicResourceVoList?.[0]?.id;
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
    height: 215px;
    .container-main {
      height: 100%;
    }
    .wrapper {
      margin-left: 16px;
    }
    .innercon {
      display: flex;
      line-height: 24px;
      padding-bottom: 10px;
      align-items: center;
    }

    .others {
      width: 100%;
      display: flex;

      line-height: 24px;
      padding-bottom: 10px;

      .left {
        width: 42%;
        display: flex;
        align-items: center;
        .innerleft {
          width: 100%;
          display: flex;
          align-items: center;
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
    }
  }
  ::v-deep .el-tabs {
    height: 100%;
    .el-tabs__header{
      margin-bottom: 16px;
    }
    .el-tabs__content {
      height: calc(100% - 56px);
    }
    .el-tab-pane {
      height: 100%;
      overflow-y: scroll;
    }
  }
}
</style>
