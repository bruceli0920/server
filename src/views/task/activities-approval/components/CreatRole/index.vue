<template>
  <div class="edit-right">
    <el-dialog
      :title="title"
      :visible="creatVisible"
      width="45%"
      :before-close="handleClose"
      custom-class="creatPop"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="creatForm"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="任务标题：" prop="roleName">
              <el-input
                v-model="ruleForm.roleName"
                clearable
                @clear="handleClearInput"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="任务单位：" prop="roleName">
              <el-input
                v-model="ruleForm.roleName"
                clearable
                @clear="handleClearInput"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="创建人名称：" prop="roleName">
              <el-input
                v-model="ruleForm.roleName"
                clearable
                @clear="handleClearInput"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="活动内容：" prop="roleName">
              <el-input
                v-model="ruleForm.roleName"
                clearable
                @clear="handleClearInput"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="报名截止时间：" prop="roleName">
              <el-date-picker
                v-model="ruleForm.roleName"
                type="datetime"
                placeholder="请选择报名截止时间"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="任务开始时间：" prop="roleName">
              <el-date-picker
                v-model="ruleForm.roleName"
                type="datetime"
                placeholder="请选择任务开始时间"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="任务结束时间：" prop="roleName">
              <el-date-picker
                v-model="ruleForm.roleName"
                type="datetime"
                placeholder="请选择任务结束时间"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="20" :xs="20" class="lastRow">
            <el-form-item label="任务置顶：" prop="roleName">
              <el-switch
                style="display: block"
                v-model="ruleForm.isTop"
                active-text="是"
                inactive-text="否"
              >
              </el-switch>

              <!--   active-color="#13ce66"
                inactive-color="#ff4949" -->
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          v-loading="submitLoading"
          :disabled="disabledBtn"
          @click="submit"
          >暂存草稿</el-button
        >

        <el-button
          v-loading="submitLoading"
          :disabled="disabledBtn"
          @click="submit"
          >提交审核</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getMnuTree } from "@/api/roleManage/index";
import { Message } from "element-ui";

export default {
  name: "",
  props: {
    creatVisible: {
      type: Boolean,
    },
    popType: "",
    submitLoading: false,
    curRow: {},
    title: "",
  },
  data() {
    return {
      treeLoading: false,
      ruleForm: {
        roleName: "",
        isTop: false,
      },
      treeData: [],
      selectedList: [],
      disabledBtn: true,
      //   submitLoading: false,
      rules: {
        roleName: [
          { required: true, message: "请输入角色名称", trigger: "blur" },
          {
            max: 50,
            message: "长度在 需要小于50个字符",
            trigger: "blur",
          },
        ],
      },
    };
  },

  watch: {
    "ruleForm.roleName": {
      handler(nval) {
        if (nval && nval.length) {
          this.disabledBtn = false;
        } else {
          this.disabledBtn = true;
        }
      },
    },

    curRow: {
      handler(nval) {
        if (nval.roleName) {
          this.ruleForm = { roleName: nval.roleName };
          const selectedKeys = nval.roleMenuOperateList.map((v) => v.menuId);

          this.$nextTick(() => {
            this.$refs.tree.setCheckedKeys(selectedKeys);
          });
        }
      },
      immediate: true,
    },
  },

  methods: {
    initData() {
      getMnuTree()
        .then((res) => {
          const { msg, code, data } = res || {};
          if (code === 200) {
            this.treeData = data;
          } else {
            Message.warning(msg);
          }
        })
        .catch((err) => {});
    },

    handleClearInput() {
      this.disabledBtn = true;
    },

    handleClose() {
      this.$emit("close", false);
    },

    submit() {
      this.$refs.creatForm.validate((valid) => {
        if (valid) {
          const data = {
            ...this.ruleForm,
            roleMenuOperateList: this.selectedList,
          };
          this.$emit("submitForm", data);
        }
      });
    },

    // 选择子级默认选中父级，选中父级不选中子级
    handleCheck(data) {
      const node = this.$refs.tree.getNode(data.id);
      this.setNode(node);
    },
    setNode(node) {
      if (node.checked) {
        //如果当前是选中checkbox,则递归设置父节点和父父节点++选中
        this.setParentNode(node);
      } else {
        //当前是取消选中,将所有子节点都取消选中
        this.setChildenNode(node);
      }

      const keys = this.$refs.tree.getCheckedKeys();
      const menuIds = keys.map((v) => {
        return { menuId: v };
      });

      this.selectedList = menuIds;
    },
    setParentNode(node) {
      if (node.parent) {
        for (const key in node) {
          if (key === "parent") {
            node[key].checked = true;
            this.setParentNode(node[key]);
          }
        }
      }
    },
    setChildenNode(node) {
      let len = node.childNodes.length;
      for (let i = 0; i < len; i++) {
        node.childNodes[i].checked = false;
        this.setChildenNode(node.childNodes[i]);
      }
    },
  },
  mounted() {
    this.initData();
  },
};
</script>

<style lang="scss" scoped>
.edit-right {
  .creatPop {
  }
  .optBtn {
    margin-top: 1px;
  }

  .btns {
    margin: 40px 80px 30px 0px;
    display: flex;
    // justify-content: space-between;
  }
}

::v-deep .el-button {
  padding: 0 40px;
}

::v-deep.el-form-item {
}

.lastRow {
  ::v-deep .el-form-item__content {
    padding-top: 10px;
  }
}
</style>
