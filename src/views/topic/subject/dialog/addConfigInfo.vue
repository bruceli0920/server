<template>
  <el-dialog
    :title="title[titleData]"
    :visible.sync="dialogVisible"
    width="35%"
    :before-close="closeDialog"
  >
    <el-form
      ref="ruleForm"
      :model="form"
      :rules="rules"
      label-width="130px"
      label-position="left"
    >
      <!-- titleData ==1 修改信息 titleData ==0 新增信息-->
      <el-form-item label="场景名称：" prop="name">
        <el-input v-model="form.name" :disabled="titleData ==1 && isInjectionFault === 1" placeholder="请输入名称" />
      </el-form-item>
      <el-form-item label="场景简介：" prop="introdution">
        <el-input v-model="form.introdution" type="textarea" maxlength="500" show-word-limit :autosize="{ minRows: 4, maxRows: 6 }" />
      </el-form-item>
      <el-form-item label="课题分类：" prop="topicTypeName" class="item">
        <el-input v-model="form.topicTypeName" disabled />
      </el-form-item>
      <el-form-item label="云平台：" prop="platformName" class="item">
        <el-input v-model="form.platformName" disabled />
      </el-form-item>
      <el-form-item label="场景类别：" prop="categoryName" class="item">
        <el-input v-model="form.categoryName" disabled />
      </el-form-item>
      <!-- <el-form-item label="建议用时：" prop="duration" class="item">
        <el-input v-model.number="form.duration"></el-input> <span>分钟</span>
      </el-form-item> -->
      <el-form-item label="备注：" prop="describes">
        <el-input v-model="form.describes" :disabled="titleData ==1 && isInjectionFault === 1" type="textarea" />
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog(false)">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from '@/api/topic'
import { mapGetters } from 'vuex'
import { number } from 'echarts/core'
const validateInteger = (rule, value, callback) => {
  const phoneReg = /^[1-9]\d*$/
  if (!phoneReg.test(value)) {
    callback(new Error('请输入用时且大于1的正整数！'))
  } else {
    callback()
  }
}
export default {
  props: ['itemInfo', 'dialogVisible', 'titleData', 'isInjectionFault'],
  computed: {
    ...mapGetters(['userName'])
  },
  watch: {
    userName: {
      handler() {
        return (this.form.createName = this.userName)
      },
      immediate: true
    }
  },
  data() {
    return {
      title: ['新增实验场景', '修改实验场景'],
      form: {
        name: null,
        topicTypeName: null,
        platformName: null,
        categoryName: null,
        category: null, // 场景类别
        type: null, // 云平台类型
        describes: null, // "描述"
        topicId: null, // 课题id
        introdution: null // "简介"
        // duration: null, //用时
      },
      rules: {
        name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
        // duration: [
        //   {
        //     required: true,
        //     message: "请输入用时且大于1的正整数！",
        //     trigger: "blur",
        //   },
        //   { validator: validateInteger, trigger: "blur" },
        // ],
      }
    }
  },
  mounted() {
    this.echoData()
  },
  methods: {
    // 新增题目
    async addscene() {
      const { code, msg } = await api.addscene(this.form)
      if (code == 200) {
        this.$message.success(msg)
        this.closeDialog('add')
        this.$emit('on-update', this.form)
      } else {
        this.$message.error(msg)
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.itemInfo) {
        for (const key in this.form) {
          if (Object.hasOwnProperty.call(this.itemInfo, key)) {
            this.form[key] = this.itemInfo[key]
            this.form.sceneId = this.itemInfo.id
          }
        }
      }
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.titleData == 1 ? this.updatescene() : this.addscene() // 判断是编辑还是新增
        } else {
          return false
        }
      })
    },

    // 修改
    async updatescene() {
      const { msg, code } = await api.updatescene(this.form)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog('update')
        this.$emit('on-update', this.form)
      } else {
        this.$message.error(msg)
      }
    },
    // 关闭弹窗
    closeDialog(data) {
      this.$refs['ruleForm'].resetFields()
      if (typeof data === 'function') {
        this.$emit('closeDialog', { type: 'close' })
      } else {
        this.$emit('closeDialog', { type: data || 'close' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.item ::v-deep .el-input {
  width: 50% !important;
}
</style>
