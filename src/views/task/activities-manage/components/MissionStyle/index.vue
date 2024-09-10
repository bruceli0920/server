<template>
  <div class="MissionStyle">
    <CardTitle title="活动风采"></CardTitle>
    <div class="formbox">
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="styleForm"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="活动风采标题：" prop="roleName">
              <!-- <el-input
                v-model="ruleForm.roleName"
                clearable
                placeholder="请输入活动风采标题"
              ></el-input> -->

              {{ `活动风采标题：` }}
            </el-form-item>
          </el-col>
        </el-row>

        <!-- <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="" prop="roleName">
              <EditorVue></EditorVue>
            </el-form-item>
          </el-col>
        </el-row> -->
      </el-form>
    </div>
    <div class="textbox">
      <el-descriptions title="">
        <el-descriptions-item label="组织单位">koorioo</el-descriptions-item>
        <el-descriptions-item label="组织人">18100</el-descriptions-item>
        <el-descriptions-item label="创建时间">创建时间</el-descriptions-item>
        <el-descriptions-item label="审批单位">koorioo</el-descriptions-item>
        <el-descriptions-item label="审批人">18100</el-descriptions-item>
        <el-descriptions-item label="审批时间">创建时间</el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="activitycon">
      <!-- <div class="label">活动内容：</div> -->

      <div class="text" v-html="richText"></div>
    </div>
  </div>
</template>

<script>
import CardTitle from "../CardTitle.vue";
export default {
  name: "",
  components: { CardTitle },
  props: {
    submitLoading: false,
    curRow: {},
    title: "",
  },
  data() {
    return {
      subloading: false,
      ruleForm: {
        roleName: "",
      },
      disabledBtn: true,
      rules: {},
      richText: "",
    };
  },

  watch: {},

  methods: {
    submit() {
      this.$refs.styleForm.validate((valid) => {
        if (valid) {
          const data = {
            ...this.ruleForm,
            roleMenuOperateList: this.selectedList,
          };
          this.$emit("submitForm", data);
        }
      });
    },
  },
  mounted() {},
};
</script>

<style lang="scss" scoped>
.MissionStyle {
  padding: 20px 0;
  .formbox {
    // margin-top: 20px;
    padding: 36px 0px 8px;
    background-color: #fff;
    ::v-deep .el-form-item__label {
      font-size: 14px;
      font-weight: 600;
      color: #606266;
    }

    ::v-deep .el-form-item__content {
      font-size: 14px;
      font-weight: 400;
      color: #606266;
    }
  }

  .activitycon {
    display: flex;
    font-size: 14px;
    font-weight: 600;
    color: #606266;
    padding-bottom: 48px;
    .label {
      // margin-right: 10px;
    }
    .text {
      font-weight: 400;
    }
  }

  // .btns {
  //   margin: 40px 80px 30px 0px;
  //   display: flex;
  // }
  ::v-deep .el-descriptions__body {
    padding-top: 0px !important;
    .el-descriptions-item__label {
      font-weight: 600;
    }
  }
}

::v-deep .el-button {
  padding: 0 40px;
}
</style>
