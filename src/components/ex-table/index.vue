<template>
  <div class="ex-table">
    <el-table ref="exTableRef" v-bind="$attrs" v-on="$listeners">
      <!-- 显示多选框 -->
      <el-table-column
        v-if="rowType==='multiple'"
        type="selection"
        :selectable="setSelectable"
        width="50"
      />
      <!-- 显示单选框 -->
      <el-table-column
        v-if="rowType==='radio'"
        width="40"
      >
        <template slot-scope="scope">
          <el-radio v-model="radioKey" :label="scope.row[radioRowKey]" @input="handleRadioClick(scope)" />
        </template>
      </el-table-column>
      <!-- 显示序号 -->
      <el-table-column
        v-if="dispalyRowNumber"
        type="index"
        label="序号"
        align="center"
        width="55"
      />
      <el-table-column
        v-for="item in tableFileds"
        :key="item.prop"
        :prop="item.prop"
        :label="item.label"
        :align="item.align || 'center'"
        :show-overflow-tooltip="showOverflowTooltip"
        v-bind="setColumnConfig(item, columnConfig)"
      >
        <template slot-scope="scope">
          <template v-if="item.slotName">
            <slot :name="item.slotName" :scope="scope" :row="scope.row">{{ item.label }}</slot>
          </template>
          <template v-else-if="item.rowType">
            <span @click.stop>
              <el-switch
                v-model="scope.row[item.prop]"
                class="switch"
                disabled
                :width="50"
                inline-prompt
                :active-value="1"
                :inactive-value="2"
                active-text="是"
                inactive-text="否"
                active-color="#1ABC9C"
                inactive-color="#CCCCCC"
              />
            </span>
          </template>
          <template v-else-if="item.isFlag">
            {{ scope.row[item.prop]==1?'锁定':'未锁定' }}
          </template>
          <template v-else>
            {{ scope.row[item.prop] || '--' }}
          </template>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页 -->
    <div v-if="displayPaping" class="ex-pagination">
      <el-pagination
        v-bind="pageAttrs"
        :current-page.sync="pageInfo.currentPage"
        :page-size.sync="pageInfo.pageSize"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'ExTable',
  inheritAttrs: false,
  props: {
    // 表格字段
    tableFileds: {
      type: Array,
      default: () => []
    },
    // 行操作
    rowOperations: {
      type: Array,
      default: () => []
    },
    total: {
      type: Number,
      default: 0
    },
    // 行类型  multiple-复选框 radio-单选
    rowType: {
      type: String,
      default: ''
    },
    // 是否显示行号
    dispalyRowNumber: {
      type: Boolean,
      default: false
    },
    rowOperationWidth: {
      type: [Number, String],
      default: 130
    },
    showOverflowTooltip: {
      type: Boolean,
      default: true
    },
    // 单选选中的绑定数据的字段， 默认id
    radioRowKey: {
      type: String,
      default: 'id'
    },
    // 当前单选的key值
    currentRadioKey: {
      type: [String, Number],
      default: ''
    },
    selectable: {
      type: Function,
      default: null
    },
    columnConfig: {
      type: Object,
      default: () => ({})
    },
    pageConfig: {
      type: Object,
      default: () => {}
    },
    pageInfo: {
      type: Object,
      default: () => {}
    },
    // 显示分页
    displayPaping: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      defaultPageConfig: {
        pageSizes: [10, 20, 30, 40, 50, 100],
        layout: 'total, sizes, prev, pager, next, jumper'
      }
    }
  },
  computed: {
    pageAttrs() {
      const attrs = {
        ...this.defaultPageConfig,
        ...this.pageConfig,
        total: this.total,
        currentPage: this.pageInfo.currentPage,
        pageSize: this.pageInfo.pageSize
      }
      if (attrs.currentPage || attrs.currentPage === 0) delete attrs.currentPage
      if (attrs.pageSize || attrs.pageSize === 0) delete attrs.pageSize
      return attrs
    },
    radioKey: {
      get() {
        return this.currentRadioKey
      },
      set(val) {
        this.$emit('update:currentRadioKey', val)
      }
    }
  },
  methods: {
    setColumnConfig(item, columnConfig = {}) {
      const selfConfig = item?.columnConfig || {}
      return { ...columnConfig, ...selfConfig }
    },
    handleSizeChange(data) {
      this.pageInfo.currentPage = 1
      this.$emit('update:pageInfo', this.pageInfo)
      this.$emit('page-change', this.pageInfo)
    },
    handleCurrentChange(data) {
      this.$emit('update:pageInfo', this.pageInfo)
      this.$emit('page-change', this.pageInfo)
    },
    getRef() {
      return this.$refs.exTableRef
    },
    handleRadioClick(scope) {
      const key = this.radioRowKey || 'id'
      this.radioKey = scope.row[key] || ''
      this.$emit('on-radio', scope)
    },
    setSelectable(row, index) {
      if (this.selectable) return this.selectable(row, index)
      return true
    }
  }
}
</script>

<style lang="scss" scoped>
.ex-table {
  height: 100%;
  .ex-pagination {
    width: 100%;
    text-align: right;
    margin-top: 8px;
  }
}
::v-deep .el-table::before {
  display: none;
}
::v-deep .el-radio__label {
    display: none;
    width: 0;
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
