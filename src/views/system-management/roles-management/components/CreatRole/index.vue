<template>
  <div class="edit-right">
    <el-dialog
      :title="title"
      :visible="creatVisible"
      width="60%"
      :before-close="handleClose"
      custom-class="creatPop"
      top="3vh"
    >
      <el-form
        ref="creatForm"
        v-loading="pageLoading"
        :model="ruleForm"
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm"
      >
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="角色名词：" prop="roleName">
              <el-input
                v-model="ruleForm.roleName"
                clearable
                @clear="handleClearInput"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="20" :xs="20">
            <el-form-item label="角色等级：" prop="roleGrade">
              <el-select
                v-model="ruleForm.roleGrade"
              >
                <el-option
                  v-for="op in roleLevelOptions"
                  :key="op.value"
                  :label="op.value"
                  :value="op.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24" :xs="24">
            <el-form-item label="权限设置：" prop="roleRight">
              <el-tree
                ref="tree"
                v-loading="treeLoading"
                :data="treeData"
                :check-strictly="true"
                show-checkbox
                node-key="id"
                default-expand-all
                :expand-on-click-node="false"
                @check="handleCheck"
              >
                <span slot-scope="{ node, data }" class="custom-tree-node">
                  <span>{{ data.name }}</span>
                </span>
              </el-tree>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button
          v-loading="submitLoading"
          :disabled="disabledBtn"
          @click="submit"
        >设置完成</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getMnuTree } from '@/api/roleManage/index'
import { Message } from 'element-ui'
import _ from 'lodash'

const roleLevelOptions = [
  { value: 1, label: 1 },
  { value: 2, label: 2 },
  { value: 3, label: 3 },
  { value: 4, label: 4 },
  { value: 5, label: 5 },
  { value: 6, label: 6 },
  { value: 7, label: 7 },
  { value: 8, label: 8 },
  { value: 9, label: 9 }
]
export default {
  name: '',
  props: {
    creatVisible: {
      type: Boolean
    },
    popType: {
      type: String,
      default: ''
    },
    submitLoading: {
      type: Boolean,
      default: false
    },
    curRow: {
      type: Object,
      default: () => {}
    },
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      roleLevelOptions,
      treeLoading: false,
      ruleForm: {
        roleName: '',
        roleGrade: 1
      },
      treeData: [],
      selectedList: [],
      disabledBtn: true,
      // submitLoading: false,
      rules: {
        roleName: [
          { required: true, message: '请输入角色名称', trigger: 'blur' },
          {
            max: 50,
            message: '长度在 需要小于50个字符',
            trigger: 'blur'
          }
        ],
        roleGrade: [{ required: true, message: '请输选择角色等级', trigger: 'change' }]
      },
      pageLoading: false
    }
  },

  watch: {
    'ruleForm.roleName': {
      handler(nval) {
        if (nval && nval.length) {
          this.disabledBtn = false
        } else {
          this.disabledBtn = true
        }
      }
    },

    curRow: {
      handler(nval) {
        if (nval.roleName) {
          this.ruleForm = { roleName: nval.roleName, roleGrade: nval.roleGrade }
          const selectedKeys = nval.roleMenuOperateList.map((v) => v.menuId)
          this.selectedList = nval.roleMenuOperateList.map((v) => {
            return { menuId: v.menuId }
          })
          this.$nextTick(() => {
            this.$refs.tree.setCheckedKeys(selectedKeys)
          })
        }
      },
      immediate: true
    }
  },
  mounted() {
    this.initData()
  },

  methods: {
    initData() {
      this.pageLoading = true
      getMnuTree()
        .then((res) => {
          const { msg, code, data } = res || {}
          if (code === 200) {
            this.treeData = this.formatTableData(data)
          } else {
            Message.warning(msg)
          }
        })
        .finally(() => {
          this.pageLoading = false
        })
    },
    formatTableData(tableData) {
      const data = _.cloneDeep(tableData)
      const showOperates = (data) => {
        data.forEach(item => {
          item.rowId = this.$uuid()
          const operates = item.operates || []
          const children = item.children || []
          if (item.pid) {
            item.type = '1'
          }
          if (item.menuId) {
            item.type = '2'
          }
          item.children = [...children, ...operates]
          if (item.children && item.children.length) {
            showOperates(item.children)
          } else {
            item.children = null
          }
        })
      }
      showOperates(data)
      return data
    },
    handleClearInput() {
      this.disabledBtn = true
    },
    handleClose() {
      this.$emit('close', false)
    },
    submit() {
      this.$refs.creatForm.validate((valid) => {
        if (valid) {
          const data = {
            ...this.ruleForm,
            roleMenuOperateList: this.selectedList
          }
          this.$emit('submitForm', data)
        }
      })
    },

    // 选择子级默认选中父级，选中父级不选中子级
    handleCheck(data) {
      const node = this.$refs.tree.getNode(data.id)
      this.setNode(node)
    },
    setNode(node) {
      debugger
      if (node.checked) {
        // 如果当前是选中checkbox,则递归设置父节点和父父节点++选中
        this.setParentNode(node)
      } else {
        // 当前是取消选中,将所有子节点都取消选中
        this.setChildenNode(node)
      }

      const keys = this.$refs.tree.getCheckedKeys()
      const menuIds = keys.map((v) => {
        return { menuId: v }
      })

      this.selectedList = menuIds
    },
    setParentNode(node) {
      if (node.parent) {
        for (const key in node) {
          if (key === 'parent') {
            node[key].checked = true
            this.setParentNode(node[key])
          }
        }
      }
    },
    setChildenNode(node) {
      const len = node.childNodes.length
      for (let i = 0; i < len; i++) {
        node.childNodes[i].checked = false
        this.setChildenNode(node.childNodes[i])
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.edit-right {
  ::v-deep .creatPop {
    max-height: 95vh;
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
::v-deep .el-tree {
  max-height: calc(100vh - 6vh - 300px);
  overflow: auto;
  border: 1px solid #DCDFE6;
  padding: 4px;
}
</style>
