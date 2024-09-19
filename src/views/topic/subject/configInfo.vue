<template>
  <div class="configInfo-list">
    <div class="configInfo-list-header">
      <div class="title">实训活动管理</div>
      <div class="title-button" @click="handleBack">
        <i class="el-icon-arrow-left" />返回
      </div>
    </div>
    <div class="configInfo-form">
      <div class="title">活动基本信息：</div>
      <div class="info">
        <div>活动名称：{{ detailInfo.trainingName || "--" }}</div>
        <div>
          活动时间：{{ formatTimee(detailInfo.startTime) }} 至
          {{ formatTimee(detailInfo.endTime) }}
        </div>
        <div>
          报名截止时间：{{ formatTimee(detailInfo.expirationTime) || "--" }}
        </div>
        <div>组织单位：{{ detailInfo.trainingUnitName || "--" }}</div>
        <div>组织人：{{ detailInfo.createName || "--" }}</div>
        <div>创建时间：{{ formatTimee(detailInfo.createTime) || "--" }}</div>
        <div>审批人：{{ detailInfo.auditor || "--" }}</div>
        <div>审批单位：{{ detailInfo.approveUnitName || "--" }}</div>
        <div>审批时间：{{ formatTimee(detailInfo.auditorTime) || "--" }}</div>
        <div>
          活动介绍：
          <span>{{ detailInfo.describes || "--" }}</span>
        </div>
      </div>
    </div>
    <div class="configInfo-table">
      <div class="title">课题配置：</div>
      <div>
        <el-collapse
          v-model="currentCollapseId"
          accordion
          @change="handleCollapseChange"
        >
          <el-collapse-item
            v-for="(item, index) in tableData"
            :key="index"
            :name="item.id"
          >
            <template slot="title">
              <div class="title-header">
                <div>课题 {{ index + 1 }}：{{ item.name }}</div>
                <div>课题分类:{{ item.topicTypeName }}</div>
                <div>云平台:{{ item.platformName }}</div>
                <div>场景类别:{{ item.categoryName }}</div>
                <div>课题状态:{{ item.statusName }}</div>
                <div>课题用途:{{ getAnswerSwatchName(item.answerSwitch) }}</div>
              </div>
            </template>
            <div class="input">
              <template v-if="item.answerSwitch && item.answerSwitch == 2">
                <div class="input-msg">用于培训的课题无需配置场景</div>
              </template>
              <template v-else>
                <div>实训场景列表</div>
                <div>已选中实验场景：{{ item.sceneIds.length }}</div>
                <div>
                  <el-button
                    v-if="showAddSceneIcon(item)"
                    type="primary"
                    @click="handleAdd(item)"
                  >新增实验场景</el-button>
                  <el-button
                    type="primary"
                    @click="handleSelect(item)"
                  >选择实验场景</el-button>
                </div>
              </template>
            </div>
            <el-checkbox-group v-model="item.sceneIds">
              <el-checkbox
                v-for="(el, i) in item.child"
                :key="i"
                :label="el.id"
              >
                {{ el.name }}
                <div v-if="item.topicTypeId && item.topicTypeId !== 1">
                  <el-button
                    v-if="item.id == el.topicId"
                    type="primary"
                    size="mini"
                    @click="handleUpdate(item, el)"
                  >修改</el-button>
                  <el-button
                    type="primary"
                    size="mini"
                    @click="handleDele(item, el)"
                  >删除</el-button>
                </div>
              </el-checkbox>
            </el-checkbox-group>
            <div v-if="!(item.answerSwitch && item.answerSwitch == 2)" class="i">
              <el-button
                type="primary"
                size="mini"
                @click="handleSave(item)"
              >保存</el-button>
              <el-button
                type="primary"
                size="mini"
                @click="handleRelease(item)"
              >发布</el-button>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
    <div class="button">
      <el-button
        type="primary"
        size="mini"
        @click="handleClick"
      >确 定</el-button>
    </div>
    <!-- 新增实验场景 -->
    <template v-if="dialogVisible">
      <addConfigInfo
        :dialog-visible="dialogVisible"
        :title-data="titleData"
        :item-info="itemInfo"
        @closeDialog="closeDialog"
      />
    </template>
    <!-- 试验场景选择窗口 -->
    <el-dialog
      v-if="visibleTestInfo.visibleTest"
      :visible.sync="visibleTestInfo.visibleTest"
      :title="visibleTestInfo.title"
      width="70%"
      @close="handleClose"
    >
      <el-input
        v-model="keyWords"
        placeholder="请输入内容"
        suffix-icon="el-icon-search"
        :clearable="true"
        @input="handleSearch"
      />
      <!-- selectTopic.topicTypeId == 1 故障注入类型课题为单选-->
      <!-- <ex-table
        v-if="selectTopic.topicTypeId === 1"
        ref="radioTable"
        :displayPaping="false"
        row-type="radio"
        :dispaly-row-number="true"
        :column-config="{}"
        :table-fileds="sceneTableFileds"
        :data="visibleTestInfo.tableData"
        row-key="id"
        radio-row-key="id"
        :current-radio-key.sync="radioSelectvalue"
        @selection-change="handleSelectChange"
        @on-radio="handleSelectRow"
        @row-click="handleRowClick"
        height="400px"
      ></ex-table> -->
      <ex-table
        ref="multipleTable"
        :display-paping="false"
        row-type="multiple"
        :dispaly-row-number="true"
        :column-config="{}"
        :table-fileds="sceneTableFileds"
        :data="visibleTestInfo.tableData"
        row-key="id"
        height="400px"
        @selection-change="handleSelectChange"
      />
      <span slot="footer">
        <el-button
          @click="visibleTestInfo.visibleTest = false"
        >取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import dayjs from 'dayjs'

import { setTaskTime, formatTimee } from '@/utils/index'
import api from '@/api/topic'
import _ from 'lodash'
import addConfigInfo from './dialog/addConfigInfo.vue'
export default {
  name: '',
  components: { addConfigInfo },
  data() {
    return {
      setTaskTime,
      formatTimee,
      currentCollapseId: '',
      detailInfo: { trainingName: null },
      tableData: [],
      cacheTableData: [],
      list: [],
      training_id: null,
      search: '',
      selectTopic: null,
      oldValueList: [],
      dialogVisible: false,
      itemInfo: {},
      titleData: null,
      visibleTestInfo: {
        visibleTest: false,
        data: null,
        title: '选择实验场景',
        tableData: [], // 可选择的场景
        sceneIds: [] // 已经选择的场景id
      },
      sceneTableFileds: [{ prop: 'name', label: '场景名称' }],
      sceneData: [],
      selections: [],
      keyWords: '',
      radioSelectvalue: ''
    }
  },
  created() {},
  mounted() {
    if (this.$route.query.id) {
      this.training_id = this.$route.query.id
      this.initData()
    }
  },
  methods: {
    async trainingconfigdetails(id) {
      const { code, msg, data } = await api.trainingconfigdetails(this.training_id, 2)
      if (code == 200 && data) {
        Object.keys(data).forEach((i) => {
          this.detailInfo[i] = data[i]
        })
        this.detailInfo.id = this.training_id
        this.tableData = data.topicVos.map((v) => {
          return {
            ...v,
            child: v.sceneVos,
            sceneIds: (v.sceneVos || []).map((v) => v.id)
          }
        })
        this.currentCollapseId = id || this.tableData?.[0]?.id || ''
        this.handleCollapseChange(this.currentCollapseId)
      }
    },
    initData() {
      this.trainingconfigdetails()
    },
    handleBack() {
      this.$router.go(-1)
    },
    handleCollapseChange(arg) {
      this.tableData.forEach((s) => {
        const cacheTopic = this.cacheTableData.find((v) => v.id === s.id)
        if (cacheTopic) {
          const cacheScene = cacheTopic.child || []
          cacheScene.forEach((c) => {
            const selectScene = s.child.find((m) => m.id === c.id)
            if (!selectScene) {
              s.child.push(c)
            }
          })
        }
        s.sceneIds = (s.child || []).map((v) => v.id)
      })
      this.selectTopic = this.tableData.find((v) => v.id === arg)
    },
    handleClick() {
      const params = _.cloneDeep(this.tableData).map((v) => {
        if (v.answerSwitch !== 2 && !v.sceneIds.length) { return this.$message.error('请给每个课题绑定对应场景！') }
        return {
          topicId: v.id || '',
          sceneIds: v.sceneIds || [],
          isInjectionFault: v.isInjectionFault
        }
      })
      api.configtopic(params).then((res) => {
        if (res.code == 200) {
          this.$message.success(res.msg)
          this.trainingconfigdetails(this.selectTopic.id)
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    handleAdd(item) {
      this.titleData = 0
      this.$set(this.itemInfo, 'platformName', item?.platformName)
      this.$set(this.itemInfo, 'type', item?.platform)
      this.$set(this.itemInfo, 'topicTypeName', item?.topicTypeName)
      this.$set(this.itemInfo, 'category', item?.category)
      this.$set(this.itemInfo, 'categoryName', item?.categoryName)
      this.$set(this.itemInfo, 'topicId', item?.id)
      this.dialogVisible = !this.dialogVisible
    },
    handleUpdate(item, row) {
      this.titleData = 1
      this.$set(row, 'platformName', item?.platformName)
      this.$set(row, 'topicTypeName', item?.topicTypeName)
      this.itemInfo = row
      this.dialogVisible = !this.dialogVisible
    },
    handleDele(item, el) {
      this.$open('删除确认', '是否确认删除当前场景', async() => {
        const data = {
          topicId: item.id,
          sceneId: el.id
        }
        api.deletetopicscene(data).then((res) => {
          if (res.code == 200) {
            this.$message.success(res.msg)
            this.tableData.forEach((v) => {
              if (v.id === item.id) {
                const deleteIndex = v.child.findIndex((s) => s.id === el.id)
                v.child.splice(deleteIndex, 1)
              }
            })
            this.setCatchInfo()
            this.trainingconfigdetails(item.id)
          } else {
            this.$message.error(msg)
          }
        })
      })
    },
    closeDialog(flag) {
      this.dialogVisible = !this.dialogVisible
      if (flag) {
        // 新增或者修改成功
        this.setCatchInfo()
        this.trainingconfigdetails(this.itemInfo.topicId)
      }
      this.search = ''
      this.itemInfo = {}
    },
    setCatchInfo() {
      this.cacheTableData = _.cloneDeep(this.tableData)
    },
    handleSelect(topicItem) {
      this.visibleTestInfo.tableData = []
      this.visibleTestInfo.visibleTest = true

      api
        .scenelist({
          category: topicItem?.category || '',
          type: topicItem?.platform || '',
          flag: topicItem.topicTypeId === 1 ? '2' : '1',
          topicId: topicItem.id || ''
        })
        .then((res) => {
          if (res.code == 200) {
            this.sceneData = _.cloneDeep(res.data || [])
            this.visibleTestInfo.tableData = this.sceneData.filter(
              (v) => v.name.indexOf(this.keyWords) !== -1
            )
            this.visibleTestInfo.sceneIds = topicItem.sceneIds
            this.$nextTick(() => {
              this.setSelectStyle(topicItem)
            })
          }
        })
    },
    handleSelectChange(selections) {
      this.selections = selections
    },
    handleSelectRow({ row }) {},
    handleRowClick(row, column, event) {
      this.radioSelectvalue = row.id
      this.selections = [row]
    },
    handleClose() {
      this.selections = []
    },
    handleConfirm() {
      const sceneIds = this.selections.map((v) => v.id)
      this.$set(this.selectTopic, 'sceneIds', sceneIds)
      this.$set(this.selectTopic, 'child', _.cloneDeep(this.selections))
      this.visibleTestInfo.visibleTest = false
    },
    handleSearch() {
      this.visibleTestInfo.tableData = this.sceneData.filter(
        (v) => v.name.indexOf(this.keyWords) !== -1
      )
    },
    setSelectStyle(topicItem) {
      // 如果是故障注入
      if (topicItem.topicTypeId === 1) {
        return (this.radioSelectvalue =
          this.visibleTestInfo?.sceneIds?.[0] || '')
      }
      // 不是故障注入
      const tableNode = this.$refs?.multipleTable?.getRef()
      this.visibleTestInfo.tableData.forEach((row) => {
        if (this.visibleTestInfo.sceneIds.indexOf(row.id) !== -1) {
          tableNode && tableNode.toggleRowSelection(row, true)
        }
      })
    },
    showAddSceneIcon(item) {
      // 是否故障注入
      const isInjectionFault = item.topicTypeId && item.topicTypeId == 1
      // 是否培训课题
      const isTrain = item.answerSwitch && item.answerSwitch == 2
      // 如果是故障注入或者培训类型课题，就不需要添加场景
      if (isInjectionFault || isTrain) return false
      return true
    },
    getAnswerSwatchName(val) {
      if (val == 2) return '培训'
      return '考试'
    },
    handleRelease(item) {
      console.log(item, '发布课题')
    },
    handleSave(item) {
      console.log(item, '保存课题')
    }
  }
}
</script>

<style lang="scss" scoped>
.configInfo-list {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0 12%;
  overflow: auto;
  .configInfo-list-header {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    &::before {
      content: " ";
      position: absolute;
      top: 50%;
      left: 0;
      transform: translateY(-50%);
      width: 10px;
      height: 22px;
      background-color: #09b28e;
    }
    .title {
      font-size: 18px;
      margin: 10px 20px 10px 15px;
    }
    .title-button {
      color: #09b28e;
      font-size: 18px;
      cursor: pointer;
    }
  }
  .title {
    font-size: 18px;
    font-weight: 600;
    margin: 20px 0px;
  }
  .configInfo-form {
    .info {
      display: flex;
      flex-wrap: wrap;
      div {
        width: calc((100% - 30px) / 3);
        // margin: 20px 0px;
        height: 44px;
      }
      div:last-child {
        width: 100%;
      }
      span {
        display: inline-block;
        width: 60%;
      }
    }
  }
}
::v-deep .el-collapse-item__header {
  background-color: transparent;
}
::v-deep .el-collapse-item__wrap {
  padding-left: 30px;
  background-color: #ffff;
}
.configInfo-table {
  // min-height: 450px;
  // overflow: scroll;
  ::v-deep .el-collapse-item__wrap {
    padding-left: 0px;
  }
  ::v-deep .el-collapse-item__content {
    padding-bottom: 0px;
  }
  .title-header {
    width: 100%;

    display: flex;
    justify-content: space-between;
    padding-right: 15px;
  }
  .input {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 10px 0px;
    font-weight: 500;
    .el-input {
      width: 200px !important;
    }
    .input-msg {
      width: 100%;
      height: 44px;
      line-height: 44px;
      text-align: center;
      color: #e6a23c;
    }
  }
  .i {
    text-align: center;
    background-color: rgb(246, 246, 246);
  }
}
::v-deep .el-checkbox-group {
  max-height: 300px;
  overflow: scroll;
  display: flex;
  flex-direction: column;
}
::v-deep .el-checkbox {
  display: flex;
  align-items: center;
  margin-right: 0px;
  padding: 0 20px 0 10px;
  margin-bottom: 10px;
  .el-checkbox__input {
    width: 14px;
  }
}
::v-deep .el-checkbox__label {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.button {
  text-align: center;
  margin: 20px 0px;
}
</style>
