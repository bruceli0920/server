<template>
  <el-row class="header" type="flex" justify="space-between" align="middle">
    <el-row>
      <el-button class="button-append" @click="isExportedLog"> 导出</el-button>
    </el-row>
    <el-row class="filter">
      <span class="operator-date">操作日期</span>
      <el-date-picker
        v-model="dateObj"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        @change="datePicker"
        clearable
      >
      </el-date-picker>
      <coss-line></coss-line>
      <el-select
      style="width:120px !important"
        v-model="userInfo.userId"
        placeholder="操作人"
        @change="operator"
        clearable
      >
        <el-option
          v-for="item in userInfo"
          :key="item.userId"
          :label="item.userName"
          :value="item.userId"
        >
        </el-option>
      </el-select>
      <coss-line></coss-line>
      <el-select
        
        style="width:120px !important"
        v-model="formData.opType"
        placeholder="日志类型"
        @change="logType"
        clearable
      >
        <el-option
          v-for="item in logTypeList"
          :key="item.value"
          :label="item.label"
          :value="item.label"
        >
        </el-option>
      </el-select>
      <coss-line></coss-line>
      <el-input
        
        placeholder="操作关键词"
        clearable
        suffix-icon="el-icon-search"
        v-model="formData.param"
        size="medium"
        @input="operateParam"
        @keyup.enter.native="operateParam"
      >
      </el-input>
    </el-row>
  </el-row>
</template>

<script>
import cossLine from "@/components/cossLine/cossLine";
export default {
  name: "",

  components: {
    cossLine,
  },

  props: {
    userInfo: {
      type: Array,
      required: true,
    },
  },

  data() {
    return {
      drawerStatus: false, //抽屉的打开标识
      value: "",
      isClick: false,
      logTypeList: [
        {
          value: "0",
          label: "登录日志",
        },
        {
          value: "1",
          label: "操作日志",
        },
      ],
      dateObj: "",
      formData: {
        startDate: 0, //开始时间
        endDate: 0, //结束时间
        username: "", //操作人名
        opType: "", //操作种类
        param: "", //操作关键词
        userId: "",
      },
    };
  },

  computed: {},

  watch: {
    userInfo() {
    },
  },

  created() {},

  mounted() {},

  methods: {
    isExportedLog() {
      // this.isClick=true;
      this.$emit("exportLog");
    },

    datePicker(val) {
      this.$emit("datePicker", val);
    },

    logType(val) {
      this.$emit("logType", val);
    },

    operateParam() {
      this.$emit("operateParam", this.formData.param);
    },

    // 选择操作人
    operator(val) {
      // console.log(val);
      this.$emit("changeOperator", val);
    },

    exportLog() {
      this.$emit("exportLog", this.formData);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
@import "~@/styles/color.scss";
::v-deep .el-date-editor.el-range-editor.el-input__inner.el-date-editor--daterange {
  width: 315px!important;
}

::v-deep .el-input--medium .el-input__inner{
  width: 300px;
  margin-right: 5px;
}
.header {
  height: $tableHeight;
  white-space: nowrap;  
  justify-content:"space-between";
  // text-align:"middle";
}
.filter {
  width: auto;
}

.button-append {
  color: $brandColor;
  border-color: $brandColor;
}

.operator-date {
  color: $commonColor;
  font-size: 14px;
  margin: 56px 16px;
}


// ::v-deep .el-date-picker {
//   width: auto;
// }

// ::v-deep .el-select .el-input__inner {
//   width: auto;
// }
</style>
