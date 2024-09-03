<template>
  <div class="experimentalCompetition">
    <main-layout>
      <div class="back">
        <span class="el-icon-back" @click="handleBack">返回</span>
      </div>
      <el-form
        ref="ruleForm"
        :model="ruleForm"
        :rules="rules"
        label-width="100px"
        class="demo-ruleForm"
        label-position="right"
      >
        <el-form-item label="实验配置标题：" prop="name" label-width="130px">
          <el-input
            v-model="ruleForm.name"
            placeholder="请输入标题"
            style="width: 300px"
          />
        </el-form-item>
        <el-form-item label="云平台：">
          <el-radio-group v-model="activeTab" @change="handleTab(activeTab)">
            <el-radio-button label="阿里云" name="阿里云" />
            <el-radio-button label="华为云" name="华为云" />
          </el-radio-group>
        </el-form-item>
        <el-form-item label="环境：" prop="envId">
          <el-select
            v-model="ruleForm.envId"
            placeholder="请选择类型"
            @click="handleEnv"
          >
            <el-option
              v-for="item in envOptions"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="日期：" prop="date1">
          <el-date-picker
            v-model="ruleForm.date1"
            :key="ruleForm.date1"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            @change="hanelChange(ruleForm.date1)"
            :picker-options="pickerOptions"
          />
        </el-form-item>
        <div class="steps">
          <el-steps :active="activeIndex" align-center>
            <el-step title="选择试题"></el-step>
            <el-step title="选择演练人员"></el-step>
            <el-step title="选择评委"></el-step>
          </el-steps>
        </div>

        <el-form-item>
          <div
            v-if="ruleForm.opeScenesList && ruleForm.opeScenesList.length > 0"
          >
            <el-row>
              <el-form-item
                label="是否指定演练人员："
                label-width="150px"
                v-if="activeIndex == 2"
              >
                <el-switch
                  v-model="ruleForm.havPlayer"
                  :active-value="1"
                  :inactive-value="2"
                  active-color="#13ce66"
                  inactive-color="#cccccc"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item
                label="是否需要评委："
                label-width="150px"
                v-if="activeIndex == 3"
              >
                <el-switch
                  v-model="ruleForm.havJudge"
                  :active-value="1"
                  :inactive-value="2"
                  active-color="#13ce66"
                  inactive-color="#cccccc"
                />
              </el-form-item>
            </el-row>
            <el-row
              v-for="(item, index) in ruleForm.opeScenesList"
              :key="index"
              class="row"
            >
              <el-form
                ref="opeScenesForm"
                :model="item"
                class="demo-ruleForm"
                label-position="right"
              >
                <el-row>
                  <el-col :span="6">
                    <el-form-item
                      :label="'科目' + (index + 1) + '：'"
                      :rules="{
                        required: true,
                        message: '请选择科目',
                        trigger: 'change',
                      }"
                      prop="opeContentId"
                    >
                      <el-select
                        v-model="item.opeContentId"
                        placeholder="请选择科目类型"
                        @change="handleChangeopeCont(item.opeContentId)"
                      >
                        <el-option
                          v-for="item in opeContentOptions"
                          :key="item.id"
                          :label="item.name"
                          :value="item.id"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col
                    v-if="activeIndex > 1 && ruleForm.havPlayer == 1"
                    :span="8"
                  >
                    <el-form-item
                      label="演练人员："
                      prop="players"
                      :rules="{
                        required: true,
                        message: '请选择演练人员',
                        trigger: 'blur',
                      }"
                    >
                      <div v-if="item.players">{{ item.players }}</div>
                      <el-button
                        v-else
                        type="primary"
                        @click="(e) => addPeople(e, item)"
                        >添加</el-button
                      >
                    </el-form-item>
                  </el-col>
                  <el-col :span="4" style="text-align: center">
                    <i
                      class="el-icon-delete"
                      @click="handleDelete(index)"
                      v-if="activeIndex == 1"
                    />
                    <i
                      v-if="index == 0 && activeIndex == 1"
                      class="el-icon-circle-plus-outline"
                      @click="handleAdd"
                    />
                  </el-col>
                </el-row>
                <el-row v-if="activeIndex == 3 && ruleForm.havJudge == 1">
                  <el-col :span="6" style="margin-top: 20px">
                    <el-form-item
                      label="评委："
                      prop="judgeNames"
                      :rules="{
                        required: true,
                        message: '请选择演评委',
                        trigger: 'blur',
                      }"
                    >
                      <div v-if="item.judgeNames">{{ item.judgeNames }}</div>
                      <el-button v-else type="primary" @click="addJudge(item)"
                        >添加</el-button
                      >
                    </el-form-item>
                  </el-col>
                  <el-col :span="6" style="margin-top: 20px">
                    <el-form-item
                      label="设置分数："
                      :rules="{
                        required: true,
                        message: '请填写分数',
                        trigger: 'blur',
                      }"
                    >
                      <el-input
                        v-model="item.highestScore"
                        style="width: 100px"
                      />
                      <span> 分</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </el-row>
          </div>
          <div v-else class="add" @click="handleAdd">
            <i class="el-icon-circle-plus-outline" /> 添加新科目
          </div>
        </el-form-item>
        <el-form-item
          v-if="!ruleForm.havPlayer || ruleForm.havPlayer == 2"
          label="演练人员："
          prop="players"
          :rules="{
            required: true,
            message: '请选择演练人员',
            trigger: 'blur',
          }"
        >
          <div style="display: flex">
            <div style="margin-right: 10px">{{ ruleForm.players }}</div>
            <el-button type="primary" @click="addPeople">添加</el-button>
          </div>
        </el-form-item>
        <div style="margin-top: 20px; text-align: center">
          <el-button
            type="primary"
            @click="up(activeIndex)"
            v-if="activeIndex > 1"
            >上一步</el-button
          >
          <el-button
            type="primary"
            @click="next(activeIndex)"
            v-if="activeIndex <= 2"
            >下一步</el-button
          >
          <el-button
            v-if="activeIndex == 3"
            type="primary"
            @click="submitForm('ruleForm')"
            >确定</el-button
          >
        </div>
      </el-form>
    </main-layout>
    <template v-if="dialogVisible">
      <add-judge
        :dialog-visible="dialogVisible"
        :item-detail="itemDetail"
        @closeDialog="closeDialog"
      />
    </template>
    <template v-if="dialogPeople">
      <add-people
        v-model="savePepleIdList"
        :label.sync="savePepleList"
        :dialog-people="dialogPeople"
        :item-detail="itemDetail"
        @closePeople="closePeople"
      />
    </template>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import mainLayout from "@/components/mainLayout/mainLayout.vue";
import AddJudge from "./dialog/addJudge.vue";
import AddPeople from "./dialog/addPeople.vue";
import api from "@/api/console";
export default {
  components: { mainLayout, AddJudge, AddPeople },
  props: ["detail"],
  data() {
    return {
      activeIndex: 1, //步骤进展变量
      dialogVisible: false,
      dialogPeople: false,
      envOptions: [],
      opeContentOptions: [],
      flag: true,
      itemDetail: null,
      savePepleList: [],
      savePepleIdList: [],
      activeTab: "阿里云",
      ruleForm: {
        creatorName: null,
        name: "", // 比武试题
        cloudType: 1, // 平台（1阿里云 2华为云）
        envId: null, // 环境
        totalScore: null,
        totalTime: null,
        beginTime: null,
        endTime: null,
        opeScenesList: [{ opeContentId: null }], // 实操场景
        playerIds: null, // 演练人
        players: null, // 演练人名
        havPlayer: null, // 1开2关
        havJudge: null,
        status: null,
        createTime: null,
        creator: 1,
        updateTime: null,
        updater: null,
        groupId: null,
        is_del: null,
        opeContentName: null,
        savePepleIdList: [],
        savePepleList: [],
        date1: [],
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        },
      },

      isListed: 1, // 1已上线 0 下线
      rules: {
        name: [
          { required: true, message: "请输入比武试题名称", trigger: "blur" },
        ],
        envId: [{ required: true, message: "请选择环境", trigger: "change" }],
        date1: [
          {
            required: true,
            message: "请选择日期",
            trigger: "blur",
          },
        ],
      },
    };
  },
  computed: {
    ...mapGetters(["sidebar", "userName"]),
  },
  watch: {
    userName: {
      handler() {
        return (this.ruleForm.creatorName = this.userName);
      },
      immediate: true,
    },
    "ruleForm.havPlayer": {
      handler(nVal) {
        if (nVal == 1) {
          this.ruleForm.savePepleIdList = [];
          this.ruleForm.savePepleList = [];
          this.ruleForm.playerIds = null;
          this.ruleForm.players = null;
        } else {
          this.ruleForm.opeScenesList.forEach((v) => {
            v.savePepleIdList = [];
            v.savePepleList = [];
            v.playerIds = null;
            v.players = null;
          });
        }
      },
      deep: true,
    },
    "ruleForm.havJudge": {
      handler(nVal) {
        if (nVal == 2) {
          this.ruleForm.opeScenesList.forEach((v) => {
            v.judgeNames = null;
            v.judgeIds = null;
          });
        }
      },
      deep: true,
    },
  },
  mounted() {
    this.queryAllByCode();
    this.findAllListTOpeContent();
    if (this.detail && this.detail.id) {
      this.flag = false;
      this.ruleForm = this.detail;
      this.ruleForm.date1 = new Array();
      this.$set(this.ruleForm.date1, 0, this.ruleForm.beginTime);
      this.$set(this.ruleForm.date1, 1, this.ruleForm.endTime);
    }
  },
  methods: {
    async queryAllByCode() {
      const { code, data } = await api.queryAllByCode("environment_type");
      if (code == 200) {
        this.envOptions = data;
      }
    },
    // 查询科目
    async findAllListTOpeContent() {
      const { code, data } = await api.findAllListTOpeContent({
        isListed: this.isListed,
      });
      if (code == 200) {
        this.opeContentOptions = data;
      }
    },
    // 提交
    async saveTOpeActivityp() {
      this.ruleForm.opeScenesList.forEach((ele) => {
        this.opeContentOptions.forEach((el) => {
          if (ele.opeContentId == el.id) {
            ele.opeContentName = el.name;
          }
        });
      });
      const { savePepleList, savePepleIdList, ...data } = this.ruleForm;
      const { code, msg } = await api.saveTOpeActivityp(data);
      if (code == 200) {
        this.$message.success(msg);
        this.$emit("changeDialogVisible");
      } else {
        this.$message.error(msg);
      }
    },
    submitForm(formName) {
      let flag01 = false;
      let flag02 = true;
      const opeScenesFormNodes = this.$refs.opeScenesForm;
      this.$refs[formName].validate((valid) => {
        if (valid) flag01 = true;
      });
      if (!flag01) return false;
      if (opeScenesFormNodes) {
        for (let i = 0, len = opeScenesFormNodes.length; i < len; i++) {
          opeScenesFormNodes[i].validate((valid) => {
            if (!valid) flag02 = false;
          });
          if (!flag02) return;
        }
      }
      this.saveTOpeActivityp();
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    hanelChange(val) {
      if (val) {
        this.ruleForm.beginTime = val[0];
        this.ruleForm.endTime = val[1];
      }
    },
    handleDelete(index) {
      this.ruleForm.opeScenesList.splice(index, 1);
    },
    handleAdd() {
      this.ruleForm.opeScenesList.push({
        opeContentId: "",
        opeContentName: null,
        judgeIds: null,
        judgeNames: "",
        highestScore: null,
        playerIds: null, // 演练人
        players: null, // 演练人名
        savePepleIdList: [],
        savePepleList: [],
      });
    },
    addJudge(val) {
      this.itemDetail = val;
      if (this.itemDetail.opeContentId) {
        this.dialogVisible = !this.dialogVisible;
      } else {
        this.$message.error("请选择科目！");
      }
    },
    closeDialog(val) {
      this.ruleForm.opeScenesList.forEach((ele) => {
        if (ele.opeContentId == val.opeContentId) {
          ele.judgeNames = val.judgeNames.join(",");
          ele.judgeIds = val.judgeIds.join(",");
        }
      });
      this.dialogVisible = !this.dialogVisible;
    },
    addPeople(e, val) {
      if (val) {
        this.itemDetail = val;
        if (!this.itemDetail.opeContentId) {
          return this.$message.error("请选择科目！");
        }
      } else {
        let count = 0;
        this.ruleForm.opeScenesList.forEach((v) => {
          if (v.opeContentId) {
            count++;
          }
        });
        if (!count) return this.$message.error("请选择科目！");
      }
      this.dialogPeople = !this.dialogPeople;
      if (val) {
        this.savePepleIdList = this.itemDetail.savePepleIdList;
        this.savePepleList = this.itemDetail.savePepleList;
      } else {
        this.savePepleIdList = this.ruleForm.savePepleIdList;
        this.savePepleList = this.ruleForm.savePepleList;
      }
    },
    closePeople(val) {
      if (this.ruleForm.havPlayer == 1) {
        this.itemDetail.savePepleIdList = this.savePepleIdList;
        this.itemDetail.savePepleList = this.savePepleList;
        this.ruleForm.opeScenesList.forEach((ele) => {
          if (ele.opeContentId == val.opeContentId) {
            ele.players = this.savePepleList.join("");
            ele.playerIds = this.savePepleIdList.join("");
          }
        });

        this.itemDetail.playerIds = this.savePepleIdList.join("");
        this.itemDetail.players = this.savePepleList.join("");
      } else {
        this.ruleForm.savePepleIdList = this.savePepleIdList;
        this.ruleForm.savePepleList = this.savePepleList;
        this.ruleForm.playerIds = this.savePepleIdList.join("");
        this.ruleForm.players = this.savePepleList.join("");
      }
      this.dialogPeople = !this.dialogPeople;
    },
    handleBack() {
      this.$emit("changeDialogVisible");
    },
    handleChangeopeCont(val) {},
    handleEnv() {},
    handleTab(item) {
      if (item == "阿里云平台") {
        this.ruleForm.cloudType = 1;
      } else {
        this.ruleForm.cloudType = 2;
      }
    },
    next(val) {
      let flag03 = true;
      const opeScenesFormNodes = this.$refs.opeScenesForm;
      if (opeScenesFormNodes) {
        for (let i = 0, len = opeScenesFormNodes.length; i < len; i++) {
          opeScenesFormNodes[i].validate((valid) => {
            if (!valid) flag03 = false;
          });
          if (!flag03) return;
        }
      }
      if (val < 3) {
        this.activeIndex++;
      }
    },
    up(val) {
      if (val <= 3) {
        this.activeIndex--;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.demo-ruleForm {
  padding: 20px 0px;
}
.experimentalCompetition {
  display: flex;
  flex-direction: column;
  height: 100%;
  .main-box {
    overflow-y: scroll;
  }
}
::v-deep .el-input,
.el-date-editor--daterange.el-input__inner {
  width: 200px;
}
.row {
  background: #fbfbfb;
  border-radius: 2px;
  padding: 20px 0px;
  margin: 10px 0px;
}
.add {
  text-align: center;
  background: #fbfbfb;
  border-radius: 2px;
  padding: 20px 0px;
  font-family: PingFangSC, PingFang SC;
  font-weight: 500;
  font-size: 18px;
  color: #333333;
  line-height: 18px;
  font-style: normal;
}
::v-deep .el-icon-delete {
  margin-right: 20px;
}
.back {
  height: 60px;
  line-height: 60px;
  cursor: pointer;
  color: $brandColor;
  span {
    // margin-right: 2px;
  }
}
.steps {
  transform: translateX(-192px);
}
// ::v-deep .el-form-item__content {
//   margin-left: 0px !important;
// }
</style>
