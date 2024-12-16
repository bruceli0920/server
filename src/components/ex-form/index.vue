<template>
  <div class="ex-form">
    <div class="ex-form-content">
      <el-form ref="form" v-bind="$attrs" v-on="$listeners">
        <el-row v-if="span">
          <el-col
            v-for="ele in fields"
            :key="ele.prop"
            :span="ele.span || span"
          >
            <template v-if="ele.slotName">
              <slot :name="ele.slotName" :data="ele" />
            </template>
            <el-form-item
              v-else
              :prop="ele.prop"
              :label="ele.label"
              :label-width="ele.labelWidth || labelWidth"
            >
              <template v-if="ele.type === 'input'">
                <el-input
                  v-if="ele.type === 'number'"
                  v-model.number="$attrs.model[`${ele.prop}`]"
                  :disabled="ele.disabled"
                  clearable
                  v-bind="ele.config"
                />
                <el-input
                  v-else
                  v-model="$attrs.model[`${ele.prop}`]"
                  :disabled="ele.disabled"
                  clearable
                  v-bind="ele.config"
                  :placeholder="ele.placeholder"
                />
              </template>
              <template v-else-if="ele.type === 'textarea'">
                <el-input
                  v-model="$attrs.model[`${ele.prop}`]"
                  type="textarea"
                  :disabled="ele.disabled"
                  clearable
                  v-bind="ele.config"
                />
              </template>
              <template v-else-if="ele.type === 'inputNumber'">
                <el-input-number
                  v-model="$attrs.model[`${ele.prop}`]"
                  :disabled="ele.disabled"
                  v-bind="ele.config"
                />
              </template>
              <template v-else-if="ele.type === 'radio'">
                <el-radio
                  v-for="radio in ele.options"
                  :key="radio.label"
                  v-model="$attrs.model[`${ele.prop}`]"
                  :label="radio.value"
                >{{ radio.label }}</el-radio>
              </template>
              <template v-else-if="ele.type === 'radio-button'">
                <el-radio-group
                  v-model="$attrs.model[`${ele.prop}`]"
                  v-bind="ele.config"
                  v-on="ele.eventConfig"
                >
                  <el-radio-button
                    v-for="radio in ele.options"
                    :key="radio.label"
                    :label="radio.value"
                  >{{ radio.label }}</el-radio-button>
                </el-radio-group>
              </template>
              <template v-else-if="ele.type === 'date'">
                <el-date-picker
                  v-model="$attrs.model[`${ele.prop}`]"
                  clearable
                  placeholder="选择日期"
                  :disabled="ele.disabled"
                  v-bind="ele.config"
                />
              </template>
              <template v-else-if="ele.type === 'datetimerange'">
                <el-date-picker
                  v-model="$attrs.model[`${ele.prop}`]"
                  type="datetimerange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                />
              </template>
              <template v-else-if="ele.type === 'select'">
                <el-select
                  v-model="$attrs.model[`${ele.prop}`]"
                  placeholder="请选择"
                  :disabled="ele.disabled"
                  clearable
                  v-bind="ele.config"
                  v-on="ele.eventConfig"
                >
                  <template v-if="ele.dataCode">
                    <template v-for="item in $dictList[ele.dataCode]">
                      <el-option
                        v-if="item"
                        :key="
                          ele.optionConfig && ele.optionConfig.key
                            ? item[ele.optionConfig.key]
                            : item.value
                        "
                        :label="
                          ele.optionConfig && ele.optionConfig.label
                            ? item[ele.optionConfig.label]
                            : item.label
                        "
                        :value="
                          ele.optionConfig && ele.optionConfig.value
                            ? item[ele.optionConfig.value]
                            : item.value
                        "
                        :disabled="
                          ele.optionConfig && ele.optionConfig.disabled
                            ? item[ele.optionConfig.disabled]
                            : item.disabled
                        "
                      />
                    </template>
                  </template>
                  <template v-else>
                    <template v-for="item in ele.options">
                      <el-option
                        v-if="item"
                        :key="
                          ele.optionConfig && ele.optionConfig.key
                            ? item[ele.optionConfig.key]
                            : item.value
                        "
                        :label="
                          ele.optionConfig && ele.optionConfig.label
                            ? item[ele.optionConfig.label]
                            : item.label
                        "
                        :value="
                          ele.optionConfig && ele.optionConfig.value
                            ? item[ele.optionConfig.value]
                            : item.value
                        "
                        :disabled="
                          ele.optionConfig && ele.optionConfig.disabled
                            ? item[ele.optionConfig.disabled]
                            : item.disabled
                        "
                      />
                    </template>
                  </template>
                </el-select>
              </template>
              <template v-else-if="ele.type === 'cascader'">
                <el-cascader
                  v-model="$attrs.model[`${ele.prop}`]"
                  :disabled="ele.disabled"
                  :options="ele.options"
                  separator
                  :show-all-levels="false"
                  v-bind="ele.config"
                />
              </template>
              <template v-else-if="ele.type === 'orgTree'">
                <org-tree
                  v-model="$attrs.model[`${ele.prop}`]"
                  v-bind="ele.config"
                  :url="ele.url"
                  :reuqest-params="ele.reuqestParams"
                  :disabled="ele.disabled"
                  @node-click="(e) => ele.nodeClick(e, $attrs.model, fields)"
                  @loadTree="(e) => ele.loadTree(e, $attrs.model, fields)"
                />
              </template>
              <template v-else-if="ele.type === 'switch'">
                <el-switch
                  v-model="$attrs.model[`${ele.prop}`]"
                  :disabled="ele.disabled"
                  v-bind="ele.config"
                />
              </template>
              <template v-else-if="ele.type === 'checkbox'">
                <el-checkbox-group v-model="$attrs.model[`${ele.prop}`]" v-bind="ele.config" v-on="ele.eventConfig">
                  <el-checkbox-button
                    v-for="item in ele.options"
                    :key="
                      ele.optionConfig && ele.optionConfig.key
                        ? item[ele.optionConfig.key]
                        : item.value
                    "
                    :label="
                      ele.optionConfig && ele.optionConfig.value
                        ? item[ele.optionConfig.value]
                        : item.value
                    "
                  >
                    {{ ele.optionConfig && ele.optionConfig.label
                      ? item[ele.optionConfig.label]
                      : item.label }}
                  </el-checkbox-button>
                </el-checkbox-group>
              </template>
            </el-form-item>
          </el-col>
          <template>
            <div
              v-if="formType === 'search' && !$slots.search"
              class="ex-form-btns"
            >
              <div class="fixed-btns">
                <el-button
                  icon="el-icon-refresh-left"
                  size="mini"
                  @click="reset"
                >重置</el-button>
                <el-button
                  type="primary"
                  icon="el-icon-search"
                  size="mini"
                  @click="search"
                >搜索</el-button>
              </div>
            </div>
            <slot name="search" />
          </template>
        </el-row>
      </el-form>
    </div>
    <!-- <template>
      <div v-if="formType==='search' || $slots.search" class="ex-form-btns">
        <div class="fixed-btns">
          <el-button icon="el-icon-refresh-left" size="mini" @click="reset">重置</el-button>
          <el-button type="primary" icon="el-icon-search" size="mini" @click="search">搜索</el-button>
        </div>
        <slot name="search" />
      </div>
    </template> -->
  </div>
</template>
<script>
export default {
  name: 'ExForm',
  components: {},
  inheritAttrs: true,
  props: {
    fields: {
      type: Array,
      default: () => []
    },
    labelWidth: {
      type: [String, Number],
      default: '80px'
    },
    // 表单类型，search--是搜索类型
    formType: {
      type: String,
      default: ''
    },
    span: {
      type: Number,
      default: 24
    }
  },

  methods: {
    getRef() {
      return this.$refs.form
    },
    search() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.$emit('on-search')
        }
      })
    },
    reset() {
      this.resetFields()
      this.$emit('on-reset')
    },
    resetFields() {
      const { fields, $attrs, $refs } = this
      fields.forEach((v) => {
        this.$set($attrs.model, v.prop, '')
      })
      $refs['form'].resetFields()
    },
    clearValidate(params) {
      this.$refs.form.clearValidate(params)
    }
  }
}
</script>
<style lang="scss" scoped>
.ex-form {
  display: flex;
  justify-content: space-between;

  .ex-form-content {
    flex: 1;
  }
  .ex-form-btns {
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    width: 200px;
    text-align: right;
  }
}
</style>
