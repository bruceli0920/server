<template>
  <div>
    <el-row class="header">
      <el-col class="header-right">
        <el-button class="button-append" type="primary" @click="handleAdd">新建</el-button>
        <el-button class="button-append" type="primary" plain @click="handleDelete(false)">批量删除</el-button>
      </el-col>
    </el-row>
    <el-table
      :data="tableList"
      style="width: 100%"
      stripe
      center
      ref="table"
      class="table"
      max-height="500"
      :row-class-name="row_class_name"
      @selection-change="selectionChange"
      @row-click="rowClick"
    >
      <el-table-column type="selection" width="55" left></el-table-column>
      <el-table-column label="群组" center>
        <template slot-scope="scope">
          <span>{{ scope.row.groupName }}</span>
        </template>
      </el-table-column>

      <el-table-column label="人员数">
        <template slot-scope="scope">
          <span>{{ scope.row.userCount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="关联排期">
        <template slot-scope="scope">
          <span>
            {{
            scope.row.scheduleName ? scope.row.scheduleName : "暂无排期"
            }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="排期开始时间">
        <template slot-scope="scope">
          <span>{{ scope.row.effectTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="排期结束时间">
        <template slot-scope="scope">
          <span>{{ scope.row.expireTime }}</span>
        </template>
      </el-table-column>

      <el-table-column label="失效状态" class="defineSwitch">
        <template slot-scope="scope">
          <span @click.stop>
            <el-switch
              disabled
              :width="50"
              inline-prompt
              v-model="scope.row.status"
              :active-value="1"
              :inactive-value="0"
              active-color="#1ABC9C"
              inactive-color="#CCCCCC"
            ></el-switch>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140">
        <template slot-scope="scope">
          <div class="tableClass">
            <el-button type="text" size="small" @click.stop="handleEdit(scope.row)">修改</el-button>
            <el-button type="text" size="small" @click.stop="handleDelete(scope.row.id)">删除</el-button>
            <el-button type="text" size="small" @click.stop="changeFlag(scope.row)">管理</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <!-- 修改弹窗 -->
    <template v-if="dialogVisible">
      <AddDialog
        :dialogVisible="dialogVisible"
        @closeDialog1="closeDialog1"
        :detailData="detailData"
        @resetList="resetList"
      ></AddDialog>
    </template>
  </div>
</template>

<script>
import { parseTime } from '@/utils/index.js'
import AddDialog from './dialog/addDialog.vue'
import api from '@/api/group'
export default {
  name: 'logMain',

  components: { AddDialog },

  props: {
    tableList: Array,
  },

  computed: {
    // 格式化时间
    formatDate() {
      return (date) => {
        return parseTime(date)
      }
    },
  },

  data() {
    return {
      selection: [],
      dialogVisible: false,
      detailData: null,
    }
  },

  computed: {
    // 格式化时间
    formatDate() {
      return (date) => {
        return parseTime(date)
      }
    },
  },

  watch: {},

  created() {},

  mounted() {},

  methods: {
    handleEdit(row) {
      this.detailData = row
      this.dialogVisible = true
    },
    // 关闭弹窗
    closeDialog1(val) {
      this.dialogVisible = val
      this.$emit('resetList')
    },

    //新增群组
    handleAdd() {
      this.detailData = null
      this.dialogVisible = true
    },
    handleDelete(val) {
      if (val) {
        this.handleDeleteGroup(val)
      } else {
        if (this.selection.length <= 0) {
          this.$message.error('请选择要删除的群组')
        } else {
          this.handleDeleteGroup(this.selection.map((item) => item.id))
        }
      }
    },
    // 删除群组
    handleDeleteGroup(groupIds) {
      this.$open(
        '删除确认',
        '是否确认删除当前群组，该群组下人员会同时删除',
        async () => {
          const { msg, code } = await api.deleteUserGroup(groupIds)
          if (code == 200) {
            this.$message.success(msg)
            this.$emit('resetList')
          } else {
            this.$message.error(msg)
          }
        }
      )
    },
    row_class_name({ row }) {
      return this.selection.find((v) => v.id == row.id) ? 'selected' : ''
    },
    selectionChange(selection) {
      this.selection = selection
    },
    rowClick(row) {
      this.$refs.table.toggleRowSelection(row)
    },

    changeFlag(row) {
      this.$emit('changeFlag', row)
      this.$emit('resetList')
    },
    resetList() {
      this.$emit('resetList')
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';
.defineSwitch {
  position: relative;
  ::v-deep .el-switch__core::before {
    content: 'OFF';
    position: absolute;
    top: 0;
    right: 5px;
    color: red;
  }
  ::v-deep .el-switch__core::before {
    content: 'ON';
    position: absolute;
    top: 0;
    left: 5px;
    color: red;
  }
}

.header {
  margin: 20px 0;
}
</style>
