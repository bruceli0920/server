<template>
  <div class="activities-management" v-loading="loading">
    <div class="header">
      <div class="title">活动审批详情</div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <BasicInfo :curRow="activityInfo"></BasicInfo>
    <!-- <TaskConfig v-if="isTaskShow" :curRow="activityInfo"></TaskConfig> -->
    <!-- <MissionStyle :curRow="activityInfo"></MissionStyle> -->

    <div class="auditbtns" v-if="isAudit">
      <el-button
        :loading="submitLoading"
        @click="handleAudit('2')"
        type="primary"
        >通过</el-button
      >
      <el-button type="primary" @click="onRejectPop">驳回</el-button>
    </div>

    <el-dialog
      title="驳回原因"
      :visible.sync="rejectVisible"
      width="50%"
      :before-close="handleClose"
      custom-class="delPop"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="creatForm"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-row :gutter="20">
          <el-col :span="23" :xs="23">
            <el-form-item label="" prop="reason" label-width="40px">
              <el-input
                v-model="ruleForm.reason"
                type="textarea"
                :rows="3"
                placeholder="请输入驳回原因"
                clearable
              >
              </el-input>
              <!--  @clear="handleClearInput" -->
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="rejectVisible = false">取 消</el-button>
        <el-button
          type="primary"
          :loading="submitLoading"
          :disabled="!ruleForm.reason"
          @click="confirmReject('3')"
          >确认驳回</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import BasicInfo from "./components/BasicInfo/index.vue";
import MissionStyle from "./components/MissionStyle/index.vue";
import TaskConfig from "./components/TaskConfig/index.vue";
import { Message } from "element-ui";
import { auditActivity, getActivityInfoById } from "@/api/activityAudit.js";
import { mapGetters } from 'vuex'

export default {
  name: "",
  components: { BasicInfo, MissionStyle, TaskConfig },
  data() {
    return {
      loading: false,
      activityInfo: {},

      // 驳回pop
      rejectVisible: false,
      popType: "",
      submitLoading: false,
      curRow: {},
      ruleForm: { reason: "" },
      rules: {},
    };
  },
  mounted() {
    this.initData();
  },
  computed: {
    isAudit() {
      return this.$route.query.type === "AUDIT";
    },
    id() {
      return this.$route.query.id;
    },
    ...mapGetters(['userOrgName', 'userName', 'nowRoleId', 'userOrgId', 'userId']),

    isTaskShow(){
      return  ![1,2,3].includes(this.activityInfo.status)
    }
  },
  methods: {
    initData() {
      this.fetchActivityInfoById();
    },
    fetchActivityInfoById() {
      this.loading = true;
      this.loading = false;
      if (this.id) {
        getActivityInfoById(this.id)
          .then((res) => {
            const { msg, code, data } = res || {};
            this.loading = false;
            if (code === 200) {
              this.activityInfo = data;
            } else {
              Message.warning(msg);
            }
          })
          .catch((err) => {
            this.loading = false;
          });
      }
    },

    handleClose() {
      this.rejectVisible = false;
    },

    onRejectPop() {
      this.submitLoading = false;
      this.rejectVisible = true;
    },

    // 审核
    handleAudit(status) {
      const reject=status == "2"?"":this.ruleForm.reason
      const params = {
        id: this.id,
        auditor: this.userName, 
        auditorId: this.userId,
        status,
        reject,
      };
      // this.popType == "add" ? { ...data } : { ...data, id: this.curRow.id };
      this.submitLoading = true;

      auditActivity(params)
        .then((res) => {
          this.submitLoading = false;
          const msg = status == "2" ? "审批通过" : "审批驳回";
          Message.success(msg);
          this.rejectVisible = false;
          this.$router.push({ path: "/topic/sxhdsp" });
        })
        .finally(() => (this.submitLoading = false));
    },

    //驳回
    async confirmReject(status) {
      this.handleAudit(status);
    },
    handleBack() {
      this.$router.go(-1)
    }
  },
};
</script>
<style lang="scss" scoped>
.activities-management {
  padding: 24px;
  background: #fff;
  overflow-y: auto;
  height: 100%;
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
    .title {
      margin-left: 20px;
      font-size: 18px;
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
}
</style>
