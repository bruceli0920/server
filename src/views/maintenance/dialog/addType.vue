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
      <el-form-item label="检修分类名称：" prop="typeName">
        <el-input
          v-model="form.typeName"
          placeholder="请输入名称"
          :disabled="titleData == 2"
        />
      </el-form-item>
      <el-form-item label="创建人：" prop="createUser">
        <el-input
          v-model="form.createUser"
          placeholder="请输入名称"
          :disabled="true"
        />
      </el-form-item>
      <el-form-item label="描述：" prop="typeDesc">
        <el-input
          v-model="form.typeDesc"
          placeholder="请输入名称"
          :disabled="titleData == 2"
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 6 }"
        />
      </el-form-item>
      <!-- <el-form-item
        label="云平台类型"
        :rules="{
          required: 'true',
          message: '请选择云平台类型',
          trigger: 'change',
        }"
        prop="platform"
      >
        <el-select
          v-model="form.platform"
          :disabled="titleData == 2"
          placeholder="请选择"
          :popper-append-to-body="false"
        >
          <el-option
            v-for="item in cloudPlatformList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item> -->
      <!-- <el-form-item
        label="关联云组件"
        :rules="{
          required: 'true',
          message: '请选择相关云组件',
          trigger: 'change',
        }"
        prop="platform"
      >
        <el-select
          :disabled="titleData == 2"
          v-model="form.cloude"
          placeholder="请选择"
          :popper-append-to-body="false"
        >
          <el-option
            v-for="item in cloudPlatformList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item> -->
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from '@/api/maintenance'
import { mapGetters } from 'vuex'
export default {
  props: {
    detailData: {
      type: Object,
      default: () => {}
    },
    dialogVisible: {
      type: Boolean,
      default: false
    },
    titleData: {
      type: Number,
      default: 0
    }
  },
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
      durationList: [
        { id: 1, name: '90分钟' },
        { id: 2, name: '60分钟' }
      ],
      title: ['新增检修分类', '修改检修分类', '查看检修分类'],
      form: {
        typeName: '', // 检修分类名称
        // typeCode: '', // 检修分类码值
        typeDesc: '', // 检修分类描述
        createUser: '',
        createTime: '',
        platform: '' // 云平台类型
      },
      tableData: [
        {
          name: '', // 名称
          topicTypeId: '', // 课题类型
          platform: '', // 运平台类型
          category: '', // 实验类型
          type: '', // 考试类型
          answerSwitch: '', // 课题用途
          duration: '', // 课题用途
          nsystemList: []
        }
      ],
      cloudPlatformList: [
        { id: 1, name: '国网云(阿里)' },
        { id: 2, name: '国网云(华为)' }
      ],
      cloude: [
        { id: 1, name: 'vpc' },
        { id: 2, name: '数据库' }
      ],
      rules: {
        typeName: [{ required: true, message: '请输入名称', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.echoData()
  },
  methods: {
    // 新增题目
    async insertTopic() {
      const { code, msg } = await api.addMaintenanceType(this.form)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog()
      } else {
        this.$message.error(msg)
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.detailData) {
        for (const key in this.form) {
          if (Object.hasOwnProperty.call(this.detailData, key)) {
            this.form[key] = this.detailData[key]
            this.form.id = this.detailData.id
          }
        }
      } else {
        this.form.createUser = this.userName
      }
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.detailData ? this.updateTopic() : this.insertTopic() // 判断是编辑还是新增
        } else {
          return false
        }
      })
    },

    // 修改
    async updateTopic() {
      const params = {
        ...this.form,
        id: this.detailData?.id
      }
      const { msg, code } = await api.updateMaintenanceType(params)
      if (code === 200) {
        this.$message.success(msg)
        this.closeDialog()
      } else {
        this.$message.error(msg)
      }
    },
    // 关闭弹窗
    closeDialog() {
      this.$refs['ruleForm'].resetFields()
      this.$emit('closeDialog', false)
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-input,
::v-deep .el-select,
::v-deep .el-date-editor {
  width: 100% !important;
}
.row {
  ::v-deep > .el-form-item__content {
    margin-left: 0px !important;
  }
}
.item {
  ::v-deep .el-input {
    width: 30% !important;
  }
  ::v-deep .el-select-dropdown {
    min-width: 160px !important;
  }
}
</style>
<style lang="scss">
/* switch按钮样式 */
.switch .el-switch__label {
  position: absolute;
  display: none;
  color: #fff !important;
}
/*打开时文字位置设置*/
.switch .el-switch__label--right {
  z-index: 1;
}
/* 调整打开时文字的显示位子 */
.switch .el-switch__label--right span {
  margin-right: 9px;
}
/*关闭时文字位置设置*/
.switch .el-switch__label--left {
  z-index: 1;
}
/* 调整关闭时文字的显示位子 */
.switch .el-switch__label--left span {
  margin-left: 22px;
}
/*显示文字*/
.switch .el-switch__label.is-active {
  display: block;
}
</style>
