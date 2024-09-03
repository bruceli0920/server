<template>
  <div class="schedule-panel">
    <el-row class="header">
      <el-col class="header-right">
        <el-radio-group v-model="activeTab" @change="handleTab(activeTab)">
          <el-radio-button
            label="阿里云平台"
            name="阿里云平台"
          ></el-radio-button>
          <el-radio-button
            label="华为云平台"
            name="华为云平台"
          ></el-radio-button>
        </el-radio-group>
        <el-button class="button-append" type="primary" @click="handleAdd"
          >创建排期</el-button
        >
      </el-col>
    </el-row>
    <div class="custome-canlendar">
      <div class="block">
        <div class="data-analysis">
          <div class="month-select">
            <el-button
              class="month-btn"
              icon="el-icon-arrow-left"
              @click="changeMonthByBtn('prev')"
            ></el-button>
            <el-date-picker
              v-model="calendarValue"
              type="month"
              format="yyyy年MM月"
              value-format="yyyy-MM"
              placeholder="选择月"
              @change="changeMonth"
            ></el-date-picker>
            <el-button
              class="month-btn"
              icon="el-icon-arrow-right"
              @click="changeMonthByBtn('next')"
            ></el-button>
          </div>
          <el-calendar v-model="calendarValue">
            <!--选中小红点-->
            <template slot="dateCell" slot-scope="{ data }">
              <div @click="handleClickDate(data)">
                <div class="spandate" :class="getClass(data, activeday)">
                  {{ data.day.split("-").slice(2).join("-") }}
                </div>
                <div v-for="(item, key) in activeday" :key="key">
                  <el-badge v-if="data.day == item.dayInfo" class="item">
                    <div
                      v-if="
                        (item.dayInfo && item.scheduleType != 1) ||
                        !item.scheduleType
                      "
                      is-item
                      class="itemNum"
                    >
                      余量:{{ item.residue }}
                    </div>
                  </el-badge>
                </div>
              </div>
            </template>
          </el-calendar>
        </div>
      </div>
    </div>
    <!-- 日程安排 -->
    <div class="schedule-list">
      <div class="item" v-for="(item, index) in scheduleList" :key="index">
        <div>排期名称：{{ item.scheduleName }}</div>
        <div>申请单位: {{ item.company }}</div>
        <div>申请人: {{ item.createName }}</div>
        <div>使用周期: {{ item.effectTime }}——{{ item.expireTime }}</div>
        <div>申请目的: {{ item.scheduleDescription }}</div>
      </div>
    </div>
    <template v-if="dialogVisible">
      <add-dialog
        :dialogVisible="dialogVisible"
        @closeDialog="closeDialog"
        :platform="platform"
      ></add-dialog>
    </template>
  </div>
</template>

<script>
import addDialog from "../schedule/addDialog.vue";
import api from "@/api/schedule";
export default {
  components: { addDialog },
  name: "schedule",
  props: {},

  data() {
    return {
      activeTab: "阿里云平台",
      platform: 1, //平台（1阿里云 2华为云）
      calendarValue: "",
      activeday: [
        { dayInfo: "2024-03-01", scheduleType: 2, residue: 10 },
        { dayInfo: "2024-03-02", scheduleType: 2, residue: 20 },
        { dayInfo: "2024-03-03", scheduleType: 2, residue: 30 },
        { dayInfo: "2024-03-04", scheduleType: 1, residue: 40 },
        { dayInfo: "2024-03-05", scheduleType: 1, residue: 50 },
        { dayInfo: "2024-03-15", scheduleType: 2, residue: 50 },
        { dayInfo: "2024-03-18", scheduleType: null, residue: 60 },
      ], // 日历组件选中的日期，小红点，时间格式必须为yyyy-MM-dd，比如3月5号要写成03-05而不是3-5
      dialogVisible: false,
      model: {},
      source: "add",
      scheduleList: [],
    };
  },

  computed: {},

  watch: {},

  created() {
    this.init();
  },

  mounted() {},

  methods: {
    handleAdd() {
      this.dialogVisible = true;
    },
    handleTab(item) {
      if (item == "阿里云平台") {
        this.platform = 1;
        this.init();
      } else {
        this.platform = 2;
        this.init();
      }
    },
    closeDialog() {
      this.dialogVisible = false;
      this.init();
    },
    // 获取系统当前月
    init() {
      let cur = new Date();
      this.calendarValue =
        cur.getFullYear() +
        "-" +
        this.formatDate(cur.getMonth() + 1) +
        "-" +
        this.formatDate(cur.getDate());

      // this.getCurMonthCanlendar();
      this.getScheduleByDate(this.calendarValue, this.platform);
    },
    // 获取选中日期所有日程
    async getScheduleByDate(day, item) {
      const { msg, code, data } = await api.findAllScheduleInfo(day, item);
      if (code == 200) {
        this.scheduleList = data;
      }
    },
    // 获取选中月所有日程
    async getCurMonthCanlendar() {
      const { msg, code, data } = await api.findAllSchedule(
        this.calendarValue.slice(0, 7),
        this.platform
      );
      if (code == 200) {
        this.activeday = data;
      }
    },
    // 点击日历中的日期
    handleClickDate(data) {
      this.getScheduleByDate(data.day, this.platform);
    },
    formatDate(m) {
      return m < 10 ? "0" + m : m;
    },
    // 月份切换
    changeMonth(val) {
      // 如果是当前月选择=当天日期
      // 如果是其他月=1号
      let selval = new Date(val);
      let selMon = selval.getMonth() + 1;
      let cur = new Date();
      let curMon = cur.getMonth() + 1;
      if (selMon === curMon) {
        this.calendarValue =
          cur.getFullYear() +
          "-" +
          this.formatDate(cur.getMonth() + 1) +
          "-" +
          this.formatDate(cur.getDate());
      } else {
        this.calendarValue = val + "-" + "01";
      }
      this.getCurMonthCanlendar();
      this.getScheduleByDate(this.calendarValue, this.platform);
    },
    // 自定义切换上月下月
    changeMonthByBtn(txt) {
      let realDate = new Date();
      let realMonth = realDate.getMonth();
      let cur = new Date(this.calendarValue);
      let curM = cur.getMonth();
      let curY = cur.getFullYear();
      let resultM = "";
      let resultY = "";
      if (txt === "prev") {
        if (curM === 0) {
          resultY = curY - 1;
          resultM = 11;
        } else {
          resultY = curY;
          resultM = curM - 1;
        }
      } else if (txt === "next") {
        if (curM === 11) {
          resultY = curY + 1;
          resultM = 0;
        } else {
          resultY = curY;
          resultM = curM + 1;
        }
      }
      let resultDate = resultM === realMonth ? realDate.getDate() : "01";
      this.calendarValue =
        resultY + "-" + this.formatDate(resultM + 1) + "-" + resultDate;
      this.getCurMonthCanlendar();
      this.getScheduleByDate(this.calendarValue, this.platform);
    },
    getClass(data, arr) {
      const select = arr.find((v) => v.dayInfo === data.day);
      if (select) {
        if (select.scheduleType === 2) return "color1";
        if (select.scheduleType === 1) return "color2";
        return "spandate";
      }
      return "";
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.schedule-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0 20px;
  .header-right {
    display: flex;
    justify-content: space-between;
  }
}
.custome-canlendar {
  background: #fff;
  // height: 540px;
  // overflow-y: auto;

  .title {
    padding: 13px 8px 12px 19px;
    border-bottom: 1px solid #f2f2f2;
    font-weight: 500;
    color: #1a1a1a;
    font-size: 16px;
    position: relative;

    &:before {
      content: "";
      display: inline-block;
      height: calc(100% - 30px);
      width: 3px;
      margin-right: 0px;
      background: #c70019;
      /*margin-top: 10px;*/
      border-radius: 5px;
      /*margin-left: 10px;*/
      position: absolute;
      left: 10px;
      top: calc(50% - 7px);
    }

    .rtbtn {
      float: right;
      ::v-deep span {
        font-size: 14px;
      }
    }
  }
  .block {
    // height: calc(100% - 46px);
    overflow-y: auto;
  }

  /*日历样式修改*/
  .data-analysis {
    position: relative;
    .month-select {
      position: absolute;
      top: 6px;
      left: 50%;
      transform: translateX(-50%);

      .month-btn {
        padding: 9px 5px;
        border: 0;

        &:hover,
        &:focus {
          color: #606266;
          background-color: #fff;
        }

        i {
          font-size: 14px;
        }
      }

      ::v-deep .el-date-editor {
        &.el-input {
          width: 100px;
        }
        .el-input__inner {
          padding: 0 5px;
          border: 0;
          letter-spacing: 1px;
          cursor: pointer;
          font-size: 14px;
        }
        .el-input__prefix,
        .el-input__suffix {
          display: none;
        }
      }
    }
    ::v-deep .el-calendar {
      .el-calendar-table .el-calendar-day {
        width: 100%;
        height: 100%;
      }
      .el-calendar__header {
        padding: 6px 20px;
        border: 0;
        justify-content: space-between;
      }

      .el-calendar__button-group .el-button-group > .el-button span {
        font-size: 14px;
      }
      .el-calendar-table thead th {
        padding: 6px 0;
        // @include level3_fontsize();
      }
      .el-calendar__title {
        visibility: hidden;
      }
      .el-calendar__body {
        padding: 8px 0;
      }
      /*隐藏上个月下个月按钮*/
      .el-button-group > .el-button:first-child,
      .el-button-group > .el-button:last-child {
        display: none;
      }
      /*去掉原本背景颜色*/
      .el-calendar-table td:hover {
        background: transparent;
      }
      /*去掉选中背景颜色*/
      .el-calendar-table td.is-selected {
        background: transparent;
      }
      /*修改每一小格大小*/
      .el-calendar-table .el-calendar-day {
        position: relative;
        padding: 6px 8px;
        text-align: center;
      }
      .el-calendar-table .el-calendar-day:hover {
        background: transparent;
      }

      td .spandate {
        //未安排排期的日期样式
        margin: auto;
        width: 46px;
        height: 46px;
        line-height: 46px;
        border-radius: 50%;
        background: #e7fbf7;

        // @include level3_fontsize();
      }
      .color1 {
        background: yellow !important;
      }
      .color2 {
        background-color: #c70019 !important;
      }
      .itemNum {
        position: absolute;
        right: 40px;
        bottom: 20px;
        width: 20%;
        font-size: 12px;
      }
      td.is-selected .spandate {
        //当前时间背景样式
        width: 46px;
        height: 46px;
        line-height: 36px;
        border-radius: 50%;
        color: #333;
        background: #94d8f6;
      }
      /*小红点样式*/
      .el-badge {
        position: absolute;
        left: 0;
        bottom: 5px;
        width: 100%;
      }
      .el-badge__content {
        background-color: #c70019;
        &.is-dot {
          width: 7px;
          height: 7px;
        }
      }
      /*日历边框颜色*/
      .el-calendar-table tr td:first-child,
      .el-calendar-table tr:first-child td,
      .el-calendar-table td {
        border: 0;
      }
    }
  }
}
::v-deep .el-calendar__button-group {
  display: none;
}
::v-deep .el-table__body tr,
td {
  height: 48px;
}
.schedule-list {
  height: calc((100% - 478px));
  overflow: scroll;
  .item {
    position: relative;
    margin-bottom: 5px;
    padding: 20px 0 20px 10px;
    line-height: 24px;
    background-color: #fbfbfb;
    cursor: pointer;

    // &::before {
    //   position: absolute;
    //   left: 0;
    //   top: 0;
    //   height: 100%;
    //   content: '';
    //   width: 3px;
    //   background: #c70019;
    // }

    .date {
      margin-right: 5px;
      font-size: 14px;
    }
    .content {
      color: #333333;
      font-size: 14px;
    }
  }
}
</style>
