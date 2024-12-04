<template>
  <el-dialog
    ref="editTopic"
    :title="title[titleData]"
    :visible.sync="dialogVisible"
    width="55%"
    :before-close="closeDialog"
  >
    <div class="title">
      <div class="name">
        <div>活动名称：</div>
        <div>{{ detailInfo.trainingName }}</div>
      </div>
      <div>
        <el-button
          type="primary"
          size="mini"
          @click="handleAdd"
          v-if="titleData !== 2"
          >新增课题</el-button
        >
      </div>
    </div>
    <div v-if="tableData && tableData.length > 0">
      <div v-for="(item, index) in tableData" :key="index" class="content">
        <el-form
          :model="item"
          :rules="rules"
          ref="ruleForm"
          label-width="100px"
          label-position="left"
          :disabled="item.disabledEdit"
        >
          <div class="item">
            <div class="listBox list-box-one">
              <el-form-item
                :label="'课题' + (index + 1)"
                :rules="{
                  required: 'true',
                  message: '请输入名称',
                  trigger: 'blur',
                }"
                prop="name"
              >
                <el-input
                  :disabled="titleData == 2"
                  v-model="item.name"
                ></el-input>
              </el-form-item>
            </div>
            <div class="listBox">
              <el-form-item
                label="课题类型"
                :rules="{
                  required: 'true',
                  message: '请选择课题类型',
                  trigger: 'change',
                }"
                prop="topicTypeId"
              >
                <el-select
                  :disabled="titleData == 2"
                  v-model="item.topicTypeId"
                  placeholder="请选择"
                  @change="handleChangeTopicType(item, item.topicTypeId)"
                  :popper-append-to-body="false"
                >
                  <el-option
                    v-for="item in topicTypeList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="云平台类型"
                :rules="{
                  required: 'true',
                  message: '请选择云平台类型',
                  trigger: 'change',
                }"
                prop="platform"
              >
                <el-select
                  :disabled="titleData == 2"
                  v-model="item.platform"
                  placeholder="请选择"
                  @change="handleChangePlatform(item.platform, item)"
                  :popper-append-to-body="false"
                >
                  <el-option
                    v-for="item in cloudPlatformList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="实验类别"
                :rules="{
                  required: 'true',
                  message: '请选择实验类别',
                  trigger: 'change',
                }"
                prop="category"
              >
                <el-select
                  :disabled="titleData == 2"
                  v-model="item.category"
                  placeholder="请选择"
                  @change="handleChangeCategory(item.platform, item)"
                  :popper-append-to-body="false"
                >
                  <el-option
                    v-for="item in categoryList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
            </div>
            <div class="listBox">
              <el-form-item
                label="考试类型"
                :rules="{
                  required: 'true',
                  message: '请选择考试类型',
                  trigger: ['blur'],
                }"
                prop="type"
              >
                <el-select
                  :disabled="
                    titleData == 2 || (item.topicTypeId == 1 && item.type == 2)
                  "
                  v-model="item.type"
                  placeholder="请选择"
                  @change="handleChangeCloud(form.type)"
                  :popper-append-to-body="false"
                >
                  <el-option
                    v-for="item in typeList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                    :disabled="item.disabled"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="课题用途"
                :rules="{
                  required: 'true',
                  message: '请选择课题用途',
                  trigger: ['blur'],
                }"
                prop="type"
              >
                <el-select
                  :disabled="
                    titleData == 2
                  "
                  v-model="item.answerSwitch"
                  placeholder="请选择"
                  @change="handleChangeCloud(form.answerSwitch)"
                  :popper-append-to-body="false"
                >
                  <el-option
                    v-for="item in topicUseList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                    :disabled="item.disabled"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="课题用时"
                :rules="{
                  required: 'true',
                  message: '请输入课题用时',
                  trigger: ['blur'],
                }"
                prop="duration"
              >
                <div class="duration-content"><el-input v-model.number="item.duration" clearable type="number" placeholder="课题用时(分钟)"/>分钟</div>
              </el-form-item>
            </div>
            <div v-if="item.type !== 1">
              <div style="margin: 10px 0px">所需环境系统列表</div>
              <div>
                <el-form-item
                  label="系统名称"
                  :rules="{
                    required: 'true',
                    message: '请选择所需要系统',
                    trigger: ['change'],
                  }"
                  prop="nsystemList"
                >
                  <el-select
                    multiple
                    :disabled="titleData == 2"
                    v-model="item.nsystemList"
                    placeholder="请选择"
                    @change="handleSystem(item, item.nsystemList)"
                    @visible-change="
                      handleChangeSystem($event, item.platform, item)
                    "
                    :popper-append-to-body="false"
                  >
                    <el-option
                      v-for="it in item.systemList"
                      :key="it.id"
                      :label="it.name"
                      :value="it.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </div>
            </div>
          </div>
        </el-form>
        <i
          class="el-icon-remove-outline"
          @click="handleRemove(item, index)"
          :style="titleData == 2 ? 'display: none' : ''"
        ></i>
      </div>
    </div>
    <div v-else style="text-align: center; magrin: 10px 0px">
      暂无课题，请点击{{ titleData === 2 ? "编辑" : "新增课题按钮" }}！
    </div>
    <span slot="footer" class="dialog-footer" v-if="titleData !== 2">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/topic";
import { mapGetters } from "vuex";
import { Message } from "element-ui";
export default {
  props: ["detailInfo", "dialogVisible", "titleData"],
  computed: {
    ...mapGetters(["userName"]),
  },
  watch: {
    userName: {
      handler() {
        return (this.form.createName = this.userName);
      },
      immediate: true,
    },
    tableData: {
      handler(val) {
      },
      immediate: true,
      deep: true,
    },
  },
  data() {
    return {
      topicTypeList: [], // 课题类型
      topicUseList: [
        { id: 2, name: '培训' },
        { id: 1, name: '考试' },
      ], // 课题用途
      cloudPlatformList: [
        { id: 1, name: "国网云(阿里)" },
        { id: 2, name: "国网云(华为)" },
      ], // 运平台类型
      categoryList: [
        { id: 1, name: "运营类" },
        { id: 2, name: "运维类" },
      ], // 实验类型
      typeList: [
        // { id: 1, name: "考试类", disabled: true },
        { id: 2, name: "实操类" },
      ], // 考试类型
      durationList: [],
      systemList: [],
      title: ["新增课题", "课题维护", "查看课题"],
      form: {
        name: "", // 名称
        topicTypeId: "", // 课题类型
        platform: "", // 运平台类型
        category: "", // 实验类型
        type: "", // 考试类型
        answerSwitch: "", // 课题用途
        duration: "", // 预计耗时
        tbTopicSystemList: [], //所需系统
      },
      rules: {},
      tableData: [
        {
          name: "", // 名称
          topicTypeId: "", // 课题类型
          platform: "", // 运平台类型
          category: "", // 实验类型
          type: "", // 考试类型
          answerSwitch: "", // 课题用途
          duration: "", // 课题用途
          nsystemList: [],
        },
      ],
    };
  },
  async mounted() {
    await this.getTopicList();
    this.echoData();
  },
  methods: {
    // 查询课题列表
    async getTopicList() {
      api.allTopicType().then((res) => {
        this.topicTypeList = res.data || [];
      });
    },
    //新增题目
    async insertTopic() {
      const data = this.tableData?.filter(v => v.isLock !== 1)
      ?.map((v) => {
        v.tbTopicSystemList = [];
        v.nsystemList?.map((el) => {
          v.tbTopicSystemList.push({ systemId: el, topicId: v.id });
        });
        const { systemId, systemList, ...newAarry } = v;
        return {
          ...newAarry,
          trainingId: this.detailInfo?.id || "",
          createName: this.userName,
          updateName: this.userName,
        };
      });

      const { code, msg } = await api.insertTopic(data);
      if (code == 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.detailInfo) {
        if (this.detailInfo?.child?.length) {
          this.tableData = this.detailInfo?.child;
          this.tableData.forEach((ele) => {
            ele.nsystemList = [];
            ele.tbTopicSystemList?.forEach((i) => {
              ele.nsystemList.push(i.systemId);
            });
            if (ele.platform) {
              api
                .findSupportsName({
                  type: ele.platform,
                })
                .then((res) => {
                  if (res.code == 200) {
                    this.$set(ele, "systemList", res.data);
                  }
                });
            }
            // 是否禁止编辑信息
            // ele.disabledEdit = this.detailInfo.isLock == 1 || this.detailInfo.isLock == 2 // 旧逻辑
            ele.disabledEdit = ele.isLock == 1 || ele.isLock == 2
          });
        } else {
          this.tableData = [];
        }
      }
    },
    confirm(formName) {
      let count = 0;
      const newAarry = this.$refs.ruleForm;
      if (newAarry) {
        for (let i = 0, len = newAarry.length; i < len; i++) {
          newAarry[i].validate((valid) => {
            if (valid) count++;
          });
        }
      }
      if (count == newAarry.length) {
        this.insertTopic();
      }
    },

    // 修改群组
    async updateTopic() {
      this.form.updateName = this.form.createName;
      const { msg, code } = await api.updateTopic(this.form);
      if (code === 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    handleChange(val) {},
    handleChangeEasy() {},
    changeTime(val) {},
    handleChangeCloud(val) {
    },
    handleChangeTopicType(item, val) {
      if (val === 1) {
        item.type = 2;
      } else {
        item.type = "";
      }
    },
    handleChangePlatform(platform, item) {
      item.nsystemList = [];
      if (platform) {
        api.findSupportsName({ type: platform }).then((res) => {
          if (res.code == 200) {
            this.$set(item, "systemList", res.data);
          }
        });
      }
    },
    handleChangeCategory(platform, item) {
      item.nsystemList = [];
      if (platform) {
        api.findSupportsName({ type: platform }).then((res) => {
          if (res.code == 200) {
            this.$set(item, "systemList", res.data);
          }
        });
      }
    },
    handleChangeSystem(val, platform, item) {
      if (val) {
        if (!platform) {
          Message.warning("请先选择云平台类型！");
        } else {
          if (!item.systemList || item.systemList.length < 1) {
            api.findSupportsName({ type: platform }).then((res) => {
              if (res.code == 200) {
                this.$set(item, "systemList", res.data);
              }
            });
          }
        }
      }
    },
    handleSystem(item, val) {
      this.$forceUpdate();
      this.$nextTick((ele) => {
        this.$set(item, "newSystemId", val);
        this.$set(item, "nsystemList", val);
      });
    },
    handleAdd() {
      this.tableData.push({
        name: "", // 名称
        topicTypeId: "", // 课题类型
        platform: "", // 运平台类型
        category: "", // 实验类型
        type: "", // 考试类型
        answerSwitch: "", // 课题用途
        duration: "", // 考试时间
        nsystemList: [], //系统列表
      });
      this.$nextTick(() => {
        const refNode = this.$refs.editTopic?.$el?.getElementsByClassName('el-dialog__body')?.[0]
        if (refNode) {
          refNode.scrollTop = refNode.scrollHeight
        }
      })
    },
    handleRemove(row, index) {
      if (row.id) {
        api.deleteTopic({ id: row.id }).then((res) => {
          if (res.code === 200) {
            this.tableData.splice(index, 1);
            this.$message.success(res.msg);
          } else {
            this.$message.warning(res.msg);
          }
        });
      } else {
        this.tableData.splice(index, 1);
      }
    },
    // 关闭弹窗
    closeDialog() {
      // this.$refs["ruleForm"].resetFields();
      this.$emit("closeDialog", false);
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__body {
  padding: 16px;
}
.title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  position: sticky;
  position: -webkit-sticky;
  height: 36px;
  top: -10px;
  z-index: 999;
  background-color: #fff;
  .name {
    display: flex;
  }
  .el-button {
    // margin-right: 90px;
    padding: 0 20px !important;
  }
}
.content {
  display: flex;
  align-items: center;
  i {
    font-size: 28px;
    margin-left: 20px;
  }
}
::v-deep .el-dialog__body {
  max-height: 520px;
  padding-top: 10px;
  overflow: scroll;
}
.listBox {
  display: flex;
  .el-form-item {
    margin-right: 10px;
  }
  .duration-content {
    display: flex;
    justify-content: space-between;
    white-space: nowrap;
    width: 189px;
    ::v-deep .el-input {
      width: 155px;
    }
  }
}
.list-box-one {
  width: 100%;
  .el-form-item {
    width: inherit;
  }
}
.item {
  padding: 20px 10px;
  margin-bottom: 10px;
  border: 1px solid #eeeeee;
}
.dialog-footer {
  .el-button {
      // margin-right: 90px;
      padding: 0 20px !important;
  }
}
</style>

