<template>
  <el-dialog
    title="请选择群组并导入"
    :visible.sync="dialogLeadStatus"
    width="25%"
    :before-close="closeDialog"
  >
    <el-form :model="form" :rules="rules" ref="ruleForm" label-width="50px">
      <el-form-item label="组名" prop="groupName">
        <el-select v-model="form.groupName" placeholder="请选择" @change="handleChange">
          <el-option
            v-for="item in groupNameList"
            :key="item.id"
            :label="item.scheduleName"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from '@/api/group'
export default {
  props: ['dialogLeadStatus'],
  data() {
    return {
      groupNameList: [], // 群组列表
      form: {
        groupName: null,
      },
      rules: {
        groupName: [{ required: true, message: '请选择组名', trigger: 'blur' }],
      },
    }
  },
  mounted() {
    this.queryUserGroups()
  },
  methods: {
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addGroup() // 判断是编辑还是新增
        } else {
          return false
        }
      })
    },
    // 新增群组
    async addGroup() {
      const { msg, code } = await api.addUserGroup(this.form)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog()
        this.$emit('resetList')
      } else {
        this.$message.error(msg)
      }
    },
    // 关闭弹窗
    closeDialog() {
      this.$refs['ruleForm'].resetFields()
      this.$emit('closeDialog')
    },
    // 获取所有群组数据
    async queryUserGroups() {
      const { code, data } = await api.queryUserGroups()
      if (code === 200 && data.length > 0) {
        this.groupNameList = data
      } else {
        this.groupNameList = []
      }
    },
    // 选择群组
    handleChange(val) {
      const data = this.groupNameList.find((ele) => ele.id === val)
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-input,
::v-deep .el-select,
::v-deep .el-date-editor {
  width: 100% !important;
}
</style>
