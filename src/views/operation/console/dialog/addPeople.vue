<template>
  <el-dialog
    title="添加人员"
    :visible.sync="dialogPeople"
    width="30%"
    :before-close="handleClose"
  >
    <el-form
      ref="ruleForm"
      :model="ruleForm"
      :rules="rules"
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
            :key="item.id"
            :label="item.groupName"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="人员列表" prop="playerIds">
        <el-checkbox-group v-model="ruleForm.playerIds" @change="handleClick">
          <el-checkbox
            v-for="item in peopleList"
            :key="item.user_id"
            :label="item.user_id"
            :value="item.user_id"
            >{{ item.user_name }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>
      <!-- <el-form-item label="确认添加人员:">
        <el-col
          :span="6"
          v-for="(item, index) in ruleForm.players"
          :key="index"
          >{{ item }}</el-col
        >
      </el-form-item>-->
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/group";
export default {
  props: ["dialogPeople", "value", "label", "itemDetail"],

  data() {
    return {
      groupList: [
        // { id: 1, groupName: '群组一', peoples: [], peopleList: [
        //   { user_id: 1, user_name: '张1' },
        //   { user_id: 2, user_name: '李2' },
        //   { user_id: 3, user_name: '王3' }
        // ] },
        // { id: 2, groupName: '群组二', peoples: [], peopleList: [
        //   { user_id: 4, user_name: '张4' },
        //   { user_id: 5, user_name: '李5' },
        //   { user_id: 6, user_name: '王6' }
        // ] },
        // { id: 3, groupName: '群组三', peoples: [], peopleList: [
        //   { user_id: 7, user_name: '张7' },
        //   { user_id: 8, user_name: '李8' },
        //   { user_id: 9, user_name: '王9' }
        // ] }
      ],
      roleId: 4, // 1管理员 2普通用户 3评委 4 演练操作人员 5 演练管理员 6 演练观摩员
      peopleList: [
        // { user_id: 1, user_name: '张三' },
        // { user_id: 2, user_name: '李四' },
        // { user_id: 3, user_name: '王五' }
      ],
      playersData: [],
      ruleForm: {
        opeContentId: null,
        groups: "",
        players: [],
        playerIds: [],
      },
      groupId: null,
      rules: {
        groups: [
          { required: true, message: "请选择人员群组", trigger: "change" },
        ],
        playerIds: [
          {
            type: "array",
            required: true,
            message: "请至少选择一个演练人员",
            trigger: "change",
          },
        ],
      },
    };
  },
  watch: {
    value: {
      handler(nVal) {
        this.ruleForm.playerIds = nVal;
      },
      deep: true,
      immediate: true,
    },
    label: {
      handler(nVal) {
        this.ruleForm.players = nVal || [];
      },
      deep: true,
      immediate: true,
    },
  },
  created() {
    this.queryGroups();
    this.ruleForm.opeContentId = this.itemDetail.opeContentId;
  },
  methods: {
    // 查询演练人员
    async queryUserInfoByRole() {
      this.peopleList = [];
      const { msg, code, data } = await api.queryUserInfoByRole(
        this.groupId,
        this.roleId
      );
      if (code == 200) {
        this.peopleList = data;
        const selectGroup = this.groupList.find((v) => v.id === this.groupId);
        selectGroup.peopleList = data;
        this.peopleList = selectGroup.peopleList || [];
      }
    },
    // 查询所有的群组
    async queryGroups() {
      const { msg, code, data } = await api.queryGroups();
      if (code == 200) {
        this.groupList = data.map((v) => {
          return { ...v, peopleList: [], peoples: [] };
        });
      }
    },
    handleClose(done) {
      this.$emit("closePeople", this.ruleForm);
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let allPeoples = [];
          this.groupList.forEach((g) => {
            allPeoples = [...allPeoples, ...g.peopleList];
          });
          const names = [];
          this.ruleForm.playerIds.forEach((el) => {
            const data = allPeoples.find((item) => item.user_id == el);
            names.push(data.user_name);
            // if (!this.playersData.includes(data)) {
            //   this.playersData.push(data)
            // }
          });
          this.ruleForm.players = names;
          this.$emit("input", this.ruleForm.playerIds);
          this.$emit("update:label", this.ruleForm.players);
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
    handleClick(item) {
      this.ruleForm.playerIds = item;
    },
  },
};
</script>

<style scoped>
::deep .el-select > .el-input {
  width: 320px !important;
}
</style>
