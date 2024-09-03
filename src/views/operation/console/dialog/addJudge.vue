<template>
  <el-dialog
    title="添加评委"
    :visible.sync="dialogVisible"
    width="30%"
    :before-close="handleClose"
  >
    <el-form
      :model="ruleForm"
      :rules="rules"
      ref="ruleForm"
      label-width="100px"
      class="demo-ruleForm"
    >
      <el-form-item label="人员群组" prop="groups">
        <el-select
          v-model="ruleForm.groups"
          placeholder="请选择公司群组"
          @change="handleChange(ruleForm.groups)"
        >
          <el-option
            v-for="item in groupList"
            :key="item.id + 'i'"
            :label="item.groupName"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="评委列表" prop="judgeIds">
        <el-checkbox-group v-model="ruleForm.judgeIds" @change="handleClick">
          <el-checkbox
            v-for="item in judgeList"
            :key="item.user_id"
            :label="item.user_id"
            :value="item.user_id"
            >{{ item.user_name }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/group";
export default {
  props: ["dialogVisible", "itemDetail"],
  data() {
    return {
      groupList: [],
      judgeList: [],
      roleId: 3, //1管理员 2普通用户 3评委 4 演练操作人员 5 演练管理员 6 演练观摩员
      ruleForm: {
        opeContentId: null,
        groups: "",
        judgeIds: [],
        judgeNames: [],
      },
      groupId: null,
      rules: {
        groups: [
          { required: true, message: "请选择人员群组", trigger: "change" },
        ],
        judgeIds: [
          {
            type: "array",
            required: true,
            message: "请至少选择一个评委",
            trigger: "change",
          },
        ],
      },
    };
  },
  created() {
    this.queryGroups();
    this.ruleForm.opeContentId = this.itemDetail.opeContentId;
  },
  methods: {
    // 查询评委
    async queryUserInfoByRole() {
      this.judgeList = [];
      const { msg, code, data } = await api.queryUserInfoByRole(
        this.groupId,
        this.roleId
      );
      if (code == 200) {
        this.judgeList = data;
      }
    },
    //查询所有的群组
    async queryGroups() {
      const { msg, code, data } = await api.queryGroups();
      if (code == 200) {
        this.groupList = data;
      }
    },
    handleClick(item) {
      this.ruleForm.judgeIds = item;
    },
    handleClose(done) {
      this.$emit("closeDialog", this.ruleForm);
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.ruleForm.judgeIds.forEach((el) => {
            const data = this.judgeList.find((item) => item.user_id == el);
            this.ruleForm.judgeNames.push(data.user_name);
          });
          this.handleClose();
        } else {
          return false;
        }
      });
    },
    handleChange(item) {
      this.groupId = item;
      this.queryUserInfoByRole();
    },
  },
};
</script>

<style>
</style>