<template>
  <div class="activity-detail">
    <div class="activity-detail-header">
      <div class="title">国网云实训服务平台 > 活动公告</div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <div class="activity-detail-title">
      <div class="detailData-trainingName"> {{ detailData.trainingName || '--'}}</div>
      <hr />
      <div class="detailData-other">
        <div>活动发起单位：{{ detailData.trainingUnitName || '--'}}</div>
        <div>发起人：{{ detailData.createName || '--'}}</div>
        <div>活动起止时间：{{formatTime(detailData.startTime)}}至{{formatTime(detailData.endTime)}}</div>
        <div>活动状态：{{ detailData.applicationStatus || '--'}}</div>
      </div>
       <hr />
    </div>
    <div v-if="contentHtml" class="detail-content">
      <editor-vue v-model="contentHtml" :readonly="true"/>
    </div>
    <div v-else class="detail-empty">暂无数据</div>
    <div v-if="displayApply" class="detail-footer">
      <el-button :disabled="!displayBtn" type="primary" @click="handleClick">活动申请</el-button>
    </div>
    <el-dialog
      v-if="dialogFormVisible"
      title="活动申请"
      :visible.sync="dialogFormVisible"
      width="35%"
    >
      <ex-form
        ref="systemForm"
        :fields="searchFields"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        :rules="rules"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import dayjs from 'dayjs'
import EditorVue from '@/views/operation/list/editor.vue'
import {
  queryCompanyCode,
  addTrainessApi,
  detailTrainessApi,
} from "@/api/home";
import { mapGetters } from "vuex";
const validatePhone = (rule, value, callback) => {
  const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/g;
  if (!phoneReg.test(value)) {
    callback(new Error("请输入正确的手机号码"));
  } else {
    callback();
  }
};

export default {
  name: "",
  components: { EditorVue },
  computed: {
      ...mapGetters([
      'userOrgName',
      "userName",
      "phone",
      "userOrgId"
    ]),
    displayApply() {
      return true
    },
    displayBtn() {
      const currentTime =  dayjs().valueOf()
      const expirationTime =  dayjs(this.detailData.expirationTime).valueOf()
      return currentTime <= expirationTime
      // return this.detailData.applicationId == 0
    }
  },
  data() {
    return {
      contentHtml: "",
      dialogFormVisible: false,
      detailData: {},
      searchFields: [
        {
          prop: "userUnitId",
          label: "单位",
          minWidth: "220",
          type: "select",
          options: [],
          config: { filterable: true },
        },
        { prop: "userName", label: "姓名", minWidth: "180", type: "input" },
        {
          prop: "userPhone",
          label: "手机号",
          minWidth: "180",
          type: "input",
          config: { maxlength: 11 },
        },
      ],
      searchData: {
        userUnitId: "",
        userPhone: "",
        userName: "",
        // userId: '',
        // userUnit: '',
      },
      rules: {
        userUnitId: [
          { required: true, message: "请选择单位", trigger: "change" },
        ],
        userName: [{ required: true, message: "请填写姓名", trigger: "blur" }],
        userPhone: [
          { required: true, message: "请填写手机号码", trigger: "input" },
          { validator: validatePhone, trigger: ["blur"] },
        ],
      },
    };
  },
  mounted() {
    this.initData();
  },
  methods: {
    initData() {
      this.getCompanyList();
      this.getDetailTrainess();
    },
    // 获取公司列表
    getCompanyList() {
      queryCompanyCode().then((res) => {
        this.searchFields[0].options = (res.data || []).map((v) => {
          return { ...v, value: v.unitCode, label: v.unitName };
        });
      });
    },
    getDetailTrainess() {
      const id = this.$route?.query?.id;
      detailTrainessApi({ id }).then((res) => {
        this.detailData = res.data
        this.contentHtml = res.data?.trainingContexts || "";
      });
    },
    handleClick() {
      this.dialogFormVisible = true;
      this.resetSearchData();
      Object.keys(this.searchData).forEach(item=>{
        if(this.searchData[item]){
          this.searchFields.forEach(ele=>{
            this.$set(ele,'disabled',true)
          })
        }
      })
      this.$nextTick(() => {
        const refNode = this.$refs.systemForm.getRef();
        refNode && refNode.resetFields();
      });
    },
    resetSearchData() {
      this.searchData = {
        userUnitId: "",
        userPhone: "",
        userName: "",
      };
      this.searchData.userUnitId = this.userOrgName || ''
      this.searchData.userName = this.userName || ''
      this.searchData.userPhone = this.phone || ''
    },
    handleCommit() {
      const refNode = this.$refs?.systemForm?.getRef();
      // 如果已经登录
      if (this.userName) {
        this.searchData.userUnitId = this.userOrgId
      }
      refNode &&
        refNode.validate((val) => {
          if (val) {
            this.dialogFormVisible = false;
            const trainingId = this.$route.query?.id || "";
            const userUnitObj = this.searchFields[0].options.find(
              (v) => v.value === this.searchData.userUnitId
            );
            const params = {
              ...this.searchData,
              trainingId,
              userId: "",
              userUnit: userUnitObj?.label || "",
            };
            addTrainessApi(params).then((res) => {
              if (res.code === 200) {
                this.$message.success(res.msg);
              } else {
                this.$message.error(res.msg);
              }
               this.resetSearchData()
            });
          }
        });
    },
    handleBack() {
      this.$router.go(-1);
    },
    formatTime(timeStamp) {
      return dayjs(timeStamp).format('YYYY-MM-DD')
    }
  },
};
</script>

<style lang="scss" scoped>
.activity-detail {
  padding: 0 12%;
  height: 100%;
  overflow: auto;
  .activity-detail-header {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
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
  .activity-detail-title {
    padding: 0 24px;
    margin-top: 24px;
    .detailData-trainingName {
      font-size: 30px;
      text-align: center;
      font-weight: 600;
      line-height: 1.5;
    }
    .detailData-other {
      display: flex;
      height: 40px;
      align-items: center;
      font-size: 20px;
      font-weight: 500;
      justify-content: space-between;
      padding: 0 10px;
    }
  }
  .detail-content {
    padding: 16px 40px;
  }
  .detail-empty {
    height: 300px;
    line-height: 300px;
    text-align: center;
    font-size: 14px;
    color: #5e6d82;
  }
  .detail-footer {
    text-align: center;
    margin-bottom: 16px;
  }
}
::v-deep .el-select {
  width: 100%;
}
::v-deep .edit-container {
  border: none;
}
</style>

