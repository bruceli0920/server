<template>
  <div class="container">
    <div class="personnel-config">
      <basic-info
        :data="basicData"
        :fields="basicDataFields"
        title="活动基本信息"
      >
        <template #taskTime>
          {{ formatTimee(basicData.createTime) || "--" }} 至
          {{ formatTimee(basicData.endTime) || "--" }}
        </template>

        <template #expirationTime>
          {{ formatTimee(basicData.registrationStartTime) || "--" }} 至
          {{ formatTimee(basicData.expirationTime) || "--" }}
        </template>
        <template #createTime>
          {{ formatTimee(basicData.createTime) || "--" }}
        </template>
        <template #auditorTime>
          {{ formatTimee(basicData.auditorTime) || "--" }}
        </template>
      </basic-info>
      <div class="personnel-config-content">
        <div class="content-header">
          <div class="content-title">课题配置</div>
        </div>
        <div class="content-main">
          <el-collapse
            v-model="currentCollapseKey"
            accordion
            @change="handleCollapseChange"
          >
            <el-collapse-item
              v-for="(item, index) in tableData"
              :key="index"
              :name="item.id"
              :class="`item-status-${item.status}`"
            >
              <template slot="title">
                <div class="title-content">
                  <div class="title-content-item">
                    {{ `课题${index + 1}` }}：<span class="title-value">{{ item.name }}</span>
                  </div>
                  <div class="title-content-item">
                    课题分类：<span class="title-value">{{ item.topicTypeName }}</span>
                  </div>
                  <div class="title-content-item">
                    云平台：<span class="title-value">{{ item.platformName }}</span>
                  </div>
                  <div class="title-content-item">
                    场景类别：<span class="title-value">{{ item.categoryName }}</span>
                  </div>
                  <div class="title-content-item">
                    课题状态：<span :class="['title-value', `title-value-${item.status}`]">{{ item.statusName }}</span>
                  </div>
                  <div class="title-content-item title-btn">
                    <!-- <el-button type="primary" size="mini" @click.stop="handleEnv(item, index)">环境配置</el-button> -->
                  </div>
                </div>
              </template>
              <div class="default-content">
                <!-- 人员-配置信息 -->
                <div class="topic-title">
                  <div>人员列表</div>
                  <div class="topic-title-btn">
                    <el-button
                      :disabled="item.status !== 1"
                      type="primary"
                      size="mini"
                      @click.stop="handlePersonnel(item, index)"
                    >新增人员</el-button>
                    <el-button
                      type="primary"
                      size="mini"
                      @click.stop="handleBatchEnv(item, index)"
                    >导入环境信息</el-button>
                  </div>
                </div>
                <div class="setting-info">
                  <ex-table
                    :display-paping="false"
                    :table-fileds="settingTableFileds"
                    :data="item.tbTraineesDtos"
                    border
                  >
                    <template #settingSlot="{ row }">
                      <template v-if="row.systemList && row.systemList.length">
                        <div
                          v-for="(settingItem, idx) in row.systemList || []"
                          :key="idx"
                          class="setting-list"
                        >
                          <div>
                            {{
                              `${settingItem.supportsSystemName || "--"}账号：`
                            }}
                          </div>
                          <div>{{ `${settingItem.accountName || "--"}` }}</div>
                        </div>
                      </template>
                      <div v-else>暂无环境信息</div>
                    </template>
                    <template #btnSlot="{ row }">
                      <el-button
                        type="text"
                        @click="handleRemovePersonnel(row)"
                      >移除</el-button>
                      <el-button
                        type="text"
                        @click="handleEnvRow(item, index, row)"
                      >配置环境信息</el-button>
                    </template>
                  </ex-table>
                </div>
                <!-- 操作手册信息 培训用途的课题显示-->
                <div
                  v-if="item.answerSwitch && item.answerSwitch === 2"
                  class="handbook-info"
                >
                  <div class="topic-title">
                    <div>培训手册信息</div>
                    <div class="topic-title-btn">
                      <el-button
                        type="primary"
                        size="mini"
                        @click.stop="handleAddHandBook(item, index)"
                      >添加培训手册</el-button>
                    </div>
                  </div>
                  <ex-table
                    :display-paping="false"
                    :table-fileds="handBookTableFileds"
                    :data="item.topicAttachmentList"
                    border
                  >
                    <template #createTime="{ row }"> {{ formatTimee(row.createTime) }} </template>
                    <template #btnSlot="{ row }">
                      <el-button
                        type="text"
                        @click="previewHandbook(item, index, row)"
                      >预览</el-button>
                      <el-button
                        type="text"
                        @click="deleteHandBook(item, index, row)"
                      >删除</el-button>
                    </template>
                  </ex-table>
                  <div class="topic-info-footer">
                    <el-button
                      v-if="dispalyBackTopicBtn(item)"
                      type="primary"
                      size="mini"
                      @click.stop="handleBackTopic(item)"
                    >取消发布</el-button>
                  </div>
                </div>
                <!-- 场景-题目信息 非培训类型课题显示-->
                <template v-else>
                  <div class="topic-title">
                    <div>场景列表</div>
                    <div class="topic-title-btn">
                      <el-button
                        type="primary"
                        size="mini"
                        :disabled="item.status !==1"
                        @click.stop="handleImportTest(item, index)"
                      >校验题目</el-button>
                      <el-button
                        type="primary"
                        size="mini"
                        :disabled="item.status !==1"
                        @click.stop="handleBatchImportTest(item, index)"
                      >导入题目</el-button>
                    </div>
                  </div>
                  <div class="topic-info">
                    <template v-if="item.sceneVos && item.sceneVos.length">
                      <!-- <div v-for="(sceneItem, inx) in item.sceneVos" :key="sceneItem.id" class="scene-list">
                                              <div class="scene-title">{{ `${inx + 1}. ${sceneItem.name}`}}</div>
                                              <div class="scene-btn"><el-button type="primary" size="mini" @click="handleQuestionConfig(item, sceneItem)">题目配置</el-button></div>
                                          </div> -->
                      <template v-for="(sceneItem, inx) in item.sceneVos">
                        <div :key="inx" class="topic-info-title">
                          <div>
                            {{ `场景信息${inx + 1}：${sceneItem.name}` }}
                          </div>
                          <el-button
                            :disabled="item.status !== 1"
                            type="primary"
                            size="mini"
                            @click="handleQuestionConfig(item, sceneItem)"
                          >题目配置</el-button>
                        </div>
                        <div :key="inx" class="topic-info-duration">
                          <div class="duration-item">
                            <span class="duration-item-label">场景介绍：</span>
                            <span class="duration-item-value">{{ sceneItem.introdution || '' }}</span>
                          </div>
                        </div>
                        <ex-table
                          :key="sceneItem.id"
                          :display-paping="false"
                          :table-fileds="getTableFileds(sceneItem)"
                          :data="sceneItem.questionList"
                          max-height="450px"
                          :dispaly-row-number="true"
                        >
                          <template #judgesList="{ row }">
                            <!-- <div>{{ row.ratingPersonName || "--" }}</div> -->
                            <div>{{ getJudgesName(row) }}</div>
                          </template>
                          <template #btnSlot="{ row }">
                            <el-button
                              :disabled="item.status !== 1"
                              type="text"
                              @click="handleQuestionUpdate(row)"
                            >修改</el-button>
                            <el-button
                              :disabled="item.status !== 1"
                              type="text"
                              @click="handleQuestionDelete(row)"
                            >删除</el-button>
                          </template>
                        </ex-table>
                      </template>
                    </template>
                    <div v-else style="text-align: center; width: 100%">
                      暂无数据
                    </div>
                    <div class="topic-info-footer">
                      <!-- <el-button type="primary" size="mini" @click.stop="handleStaging()">保 存</el-button> -->
                      <el-button
                        v-if="dispalyBackTopicBtn(item)"
                        type="primary"
                        size="mini"
                        @click.stop="handleBackTopic(item)"
                      >取消发布</el-button>
                      <el-button
                        :disabled="item.status !== 1"
                        type="primary"
                        size="mini"
                        @click.stop="handlePaper(item)"
                      >预览试卷</el-button>
                      <el-button
                        :disabled="item.status !== 1"
                        type="primary"
                        size="mini"
                        @click.stop="handleNewSave(item)"
                      >配置完成
                      </el-button>
                    </div>
                  </div>
                </template>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
        <div class="content-footer">
          <!-- <el-button type="primary" size="mini" @click.stop="handlePaper()">预览试卷</el-button>
                    <el-button type="primary" size="mini" @click.stop="handleSave()">确认配置 </el-button> -->
        </div>
      </div>
    </div>
    <!-- 人员配置 -->
    <personnel-config-dialog
      v-if="visiblePersonnelConfig"
      v-model="visiblePersonnelConfig"
      :basic-data="basicData"
      :data="currentTopic"
      :current-sort="currentSort"
      @on-submit="handleSubmitPersonnel"
    />
    <!-- 环境配置 -->
    <env-config
      v-if="visibleEnvConfig"
      v-model="visibleEnvConfig"
      :data="currentTopic"
      :current-sort="currentSort"
      :basic-data="basicData"
    />
    <!-- 题目配置 -->
    <question-config
      v-if="visibleQuestionConfig"
      v-model="visibleQuestionConfig"
      :data="currentScene"
      @on-close="handleCloseQuestionConfig"
    />
    <!-- 环境配置窗口 -->
    <env-config-dialog
      v-if="envDialogVisible"
      v-model="envDialogVisible"
      :data="selectPersonnel"
      :topic-data="selectTopic"
      @on-success="handleConfigSuccess"
    />
    <!-- 编辑题目窗口 -->
    <question-config-dialog
      v-if="questionConfigVisible"
      v-model="questionConfigVisible"
      title="编辑题目"
      :modal="true"
      :data="questionItem"
      @on-submit="handleQuestionSubmit"
    />
    <!-- 试卷预览 -->
    <el-dialog
      v-if="testPaperVisible"
      title="试卷预览"
      :fullscreen="true"
      :visible.sync="testPaperVisible"
      custom-class="test-paper-dialog"
      :show-close="false"
    >
      <template #title>
        <div class="dialog-title">
          <div>试卷预览</div>
          <div class="title-button" @click="testPaperVisible = false">
            <i class="el-icon-arrow-left" />返回
          </div>
        </div>
      </template>
      <test-paper :basic-data="basicData" :show-test-paper="showTestPaperList" :check-test-paper="checkTestPaper" :is-check-test="isCheckTest" />
    </el-dialog>
    <!-- 批量导入环境信息，批量导入题目，上传校验 -->
    <file-import
      v-if="displayFileImport"
      v-model="displayFileImport"
      :title="fileImportInfo.title"
      :label="fileImportInfo.label"
      :has-template="true"
      @on-close="handleConfigClose"
      @on-submit="handleConfigSubmit"
      @download-template="handleConfigTemplate"
    />

    <!-- 添加用户手册 -->
    <file-import
      v-if="handbookUpload"
      v-model="handbookUpload"
      title="上传培训手册"
      label=""
      tip="请上传pdf格式"
      accept=".pdf"
      :has-template="false"
      @on-close="handlehandbookClose"
      @on-submit="handlehandbookSubmit"
    />
  </div>
</template>

<script>
import { formatTimee } from '@/utils/index'
import BasicInfo from './components/basic-info.vue' // 基本信息
import PersonnelConfigDialog from './components/personnel-config-dialog.vue' // 人员配置
import QuestionConfig from './question-config.vue' // 人员配置
import EnvConfig from './env-config.vue' // 环境配置
import EnvConfigDialog from './components/env-config-dialog-new.vue'
import QuestionConfigDialog from './components/question-config-dialog.vue'
import FileImport from '@/views/components/file-import-dialog/index.vue'
import TestPaper from './test-paper.vue' // 试卷预览
import api from '@/api/topic'
import {
  confirmTraining,
  removeActivityPersonnel,
  queryQuestionByScene,
  updateQuestions,
  deleteQuestions,
  topicconfigsubmit,
  exportTrainingSupport,
  importTraineesSupport,
  uploadTrainFiles,
  downloadTrainFiles,
  deleteTrainFiles,
  batchExportQuestionTemplate,
  checkImportAllSceneQuestions,
  importAllSceneQuestions
} from '@/api/task'
import { puclicDownloadExcel } from '@/api/public'
import _ from 'lodash'
import { mapGetters } from 'vuex'

export default {
  name: 'PersonnelConfig',
  components: {
    BasicInfo,
    PersonnelConfigDialog,
    EnvConfig,
    QuestionConfig,
    TestPaper,
    EnvConfigDialog,
    QuestionConfigDialog,
    FileImport
  },
  data() {
    return {
      formatTimee,
      trainingId: '',
      basicData: {},
      basicDataFields: [
        { prop: 'trainingName', label: '活动名称' },
        { prop: 'taskTime', label: '活动时间', slotName: 'taskTime' },

        {
          prop: 'expirationTime',
          label: '报名时间',
          slotName: 'expirationTime'
        },

        { prop: 'trainingUnitName', label: '组织单位' },
        { prop: 'createName', label: '组织人' },

        { prop: 'createTime', label: '创建时间', slotName: 'createTime' },
        { prop: 'approveUnitName', label: '审批单位' },
        { prop: 'auditor', label: '审批人' },
        { prop: 'auditorTime', label: '审批时间', slotName: 'auditorTime' },
        { prop: 'describes', label: '活动介绍' }
        // { prop: 'mmmmm', label: '有无风采' },
      ],
      visiblePersonnelConfig: false,
      currentTopic: null, // 当前课题
      currentSort: 0, // 当前课题排序
      tableData: [],
      visibleEnvConfig: false,
      visibleQuestionConfig: false,
      currentScene: null, // 当前场景
      testPaperVisible: false,
      settingTableFileds: [
        { prop: 'userName', label: '实训人名称', columnConfig: {}},
        { prop: 'userUnit', label: '单位名称', columnConfig: {}},
        { prop: 'account', label: '账号', columnConfig: {}},
        {
          prop: 'userStatusName',
          label: '环境信息',
          columnConfig: {},
          slotName: 'settingSlot'
        },
        {
          prop: '',
          label: '操作',
          columnConfig: { width: '160px' },
          slotName: 'btnSlot'
        }
      ],
      handBookTableFileds: [
        { prop: 'attachmentName', label: '名称', columnConfig: {}},
        { prop: 'createName', label: '创建人', columnConfig: {}},
        {
          prop: 'createTime',
          slotName: 'createTime',
          label: '创建时间',
          columnConfig: {}
        },
        {
          prop: '',
          label: '操作',
          columnConfig: { width: '160px' },
          slotName: 'btnSlot'
        }
      ],
      topicTableFileds: [
        { prop: 'title', label: '', columnConfig: {}, align: 'left' }, // label为当前场景名称，字段取值题目名称
        {
          prop: 'judgesList',
          label: '评委',
          columnConfig: { width: '320px' },
          slotName: 'judgesList'
        },
        {
          prop: '',
          label: '操作',
          columnConfig: { width: '160px' },
          slotName: 'btnSlot'
        }
      ],
      envDialogVisible: false,
      selectPersonnel: null,
      questionConfigVisible: false,
      questionItem: {},
      showTestPaperList: [],
      displayFileImport: false,
      fileImportInfo: {
        type: 'env',
        title: '批量导入环境信息',
        label: '批量上传'
      },
      currentCollapseKey: '',
      handbookUpload: false,
      isCheckTest: false,
      checkTestPaper: []
    }
  },
  watch: {
    value: {
      handler(nVal) {
        this.dialogVisible = nVal
      },
      immediate: true
    }
  },
  mounted() {
    this.initData()
  },
  computed: {
    ...mapGetters(['userName', 'userId'])
  },
  methods: {
    initData(openCollapseKey) {
      this.trainingId = this.$route.query?.trainingId || ''
      return new Promise((resolve, reject) => {
        api.trainingconfigdetails(this.trainingId, 2).then((res) => {
          this.basicData = res.data
          // 只显示非待发布状态的数据
          this.tableData = (res.data?.topicVos || []).filter(v => v.status || v.status !== 0)
          if (this.tableData.length) {
            this.currentCollapseKey = openCollapseKey || this.tableData[0].id
            this.handleCollapseChange(this.currentCollapseKey)
          }
          resolve(true)
        }).catch(() => {
          reject(false)
        })
      })
    },
    // 打开或者关闭折叠面板
    handleCollapseChange(arg) {
      if (arg) {
        // 打开折叠面板
        const selectCollapse = this.tableData.find((v) => v.id === arg)
        if (selectCollapse && selectCollapse.sceneVos) {
          selectCollapse.sceneVos.forEach((s) => {
            queryQuestionByScene({ sceneId: s.id || '' }).then((res) => {
              this.$set(s, 'questionList', res.data || [])
            })
          })
        }
      }
    },
    // 处理人员配置按钮
    handlePersonnel(item, index) {
      this.currentTopic = item
      this.currentSort = index + 1
      this.visiblePersonnelConfig = true
    },
    // 处理环境配置按钮
    handleEnv(item, index) {
      if (item.tbTraineesDtos && item.tbTraineesDtos.length) {
        this.currentTopic = item
        this.currentSort = index + 1
        this.visibleEnvConfig = true
      } else {
        this.$message.warning('请配置人员')
      }
    },
    handleBatchEnv(item, index) {
      if (item?.tbTraineesDtos?.length) {
        this.selectTopic = item
        this.fileImportInfo.type = 'env'
        this.fileImportInfo.title = '批量导入环境信息'
        this.fileImportInfo.label = '批量上传'
        this.displayFileImport = true
        return
      }
      this.$message.warning('请新增人员')
    },
    // 回退按钮显示
    dispalyBackTopicBtn(item) {
      if (item.status == 1) return true
      return false
    },
    // 回退课题
    handleBackTopic(item) {
      this.$open(
        '回退提示',
        '确定回退课题？',
        () => {
          api.resetTopic({ topicId: item.id }).then(res => {
            if (res.code === 200) {
              this.$message.success(res.msg)
              this.initData()
            }
          })
        }
      )
    },
    handleEnvRow(item, index, row) {
      // this.currentTopic = item
      // this.currentSort = index + 1
      this.selectPersonnel = row
      this.selectTopic = item
      this.envDialogVisible = true
    },
    // 处理题目配置
    handleQuestionConfig(item, sceneItem) {
      this.currentTopic = item
      this.currentScene = sceneItem
      this.currentScene.trainingId = item.trainingId || ''
      this.visibleQuestionConfig = true
    },
    // 处理试卷预览按钮
    handlePaper(item) {
      if (item) {
        this.showTestPaperList = [item.id]
      }
      this.isCheckTest = false
      this.checkTestPaper = []
      this.testPaperVisible = true
    },
    handleSubmitPersonnel(item) {
      this.initData(item.id)
    },
    // 保存扭转状态
    handleSave() {
      confirmTraining({ id: this.basicData?.id || '' }).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.$router.push({
            path: '/topic/sxrwpz'
          })
        } else {
          this.$message.warning(res.msg)
        }
      })
    },
    // 扭转状态 新接口
    handleNewSave(item) {
      const params = {
        trainingId: this.trainingId,
        topicIds: [item.id],
        operator: this.userName
      }
      topicconfigsubmit(params).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          this.$router.push({
            path: '/topic/sxrwpz'
          })
        } else {
          this.$message.warning(res.msg)
        }
      })
    },
    handleStaging() {},
    getTableFileds(sceneItem) {
      const fields = _.cloneDeep(this.topicTableFileds || []).map((v) => {
        if (v.prop === 'title') {
          // v.label = sceneItem.name
          v.label = '题目详情'
        }
        return v
      })
      return fields
    },
    handleQuestionUpdate(row) {
      this.questionItem = row
      this.questionItem = row
      this.questionItem.ratingPerson = (row?.questionJudgeDtoList || []).map(v => v.judgeId), // 题目评分人 id
      this.questionConfigVisible = true
    },
    handleQuestionDelete(row) {
      this.$open('删除确认', '确定删除当前题目？', () => {
        deleteQuestions({ id: row.id || '' }).then((res) => {
          if (res.code === 200) {
            this.$message.success(res.msg)
            queryQuestionByScene({ sceneId: row.sceneId || '' }).then((res) => {
              this.tableData.forEach((t) => {
                (t.sceneVos || []).forEach((s) => {
                  if (s.id === row.sceneId) {
                    this.$set(s, 'questionList', res.data || [])
                  }
                })
              })
            })
          } else {
            this.$message.error(res.msg)
          }
        })
      })
    },
    handleQuestionSubmit(rowData) {
      const params = {
        ...rowData,
        sceneId: this.questionItem?.sceneId || ''
      }
      const questionsFun = updateQuestions
      questionsFun(params).then((res) => {
        if (res.code === 200) {
          this.$message.success(res.msg)
          queryQuestionByScene({
            sceneId: this.questionItem?.sceneId || ''
          }).then((res) => {
            this.questionConfigVisible = false
            this.tableData.forEach((t) => {
              (t.sceneVos || []).forEach((s) => {
                if (s.id === this.questionItem?.sceneId) {
                  this.$set(s, 'questionList', res.data || [])
                }
              })
            })
          })
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    handleRemovePersonnel(row) {
      this.$open('移除确认', '确定移除当前人员？', () => {
        const params = {
          trainingId: row.trainingId || '',
          userId: row.userId || '',
          topicId: row.topicId || ''
        }
        removeActivityPersonnel(params).then((res) => {
          if (res.code === 200) {
            this.$message.success(res.msg)
            this.initData(this.currentCollapseKey)
          } else {
            this.$message.error(res.msg)
          }
        })
      })
    },
    handleCloseQuestionConfig() {
      const { currentScene } = this
      queryQuestionByScene({ sceneId: currentScene.id || '' }).then((res) => {
        this.tableData.forEach((t) => {
          (t.sceneVos || []).forEach((s) => {
            if (s.id === currentScene.id) {
              this.$set(s, 'questionList', res.data || [])
            }
          })
        })
      })
    },
    // 模板下载
    handleConfigTemplate() {
      // 环境配置模板下载
      if (this.fileImportInfo.type === 'env') {
        const params = {
          trainingId: String(this.trainingId),
          topicId: String(this.selectTopic.id || '')
        }
        exportTrainingSupport(params).then((res) => {
          const { data, fileName } = res
          if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
          puclicDownloadExcel(data, fileName)
        })
      }
      // 导入校验模板下载
      if (this.fileImportInfo.type === 'test') {
        const params = {
          trainingId: String(this.trainingId),
          topicId: String(this.selectTopic.id || '')
        }
        batchExportQuestionTemplate(params).then((res) => {
          const { data, fileName } = res
          if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
          puclicDownloadExcel(data, fileName)
        })
      }
      // 批量导入校验模板下载
      if (this.fileImportInfo.type === 'batch-test') {
        const params = {
          trainingId: String(this.trainingId),
          topicId: String(this.selectTopic.id || '')
        }
        batchExportQuestionTemplate(params).then((res) => {
          const { data, fileName } = res
          if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
          puclicDownloadExcel(data, fileName)
        })
      }
    },

    handleConfigSubmit(fileList) {
      // 环境配置信息导入
      if (this.fileImportInfo.type === 'env') {
        return this.importEnvInfo(fileList)
      }
      // 批量导入题目
      if (this.fileImportInfo.type === 'batch-test') {
        return this.batchImportQuestionInfo(fileList)
      }
      // 上传校验
      if (this.fileImportInfo.type === 'test') {
        return this.uploadTestInfo(fileList)
      }
    },
    // 环境配置信息导入
    importEnvInfo(fileList) {
      const formData = new FormData();
      (fileList || []).forEach((item) => {
        formData.append('file', item.raw)
        formData.append('topicId', String(this.selectTopic.id || ''))
        formData.append('trainingId', String(this.trainingId))
      })
      importTraineesSupport(formData).then((res) => {
        if (res.code === 200) {
          this.displayFileImport = false
          this.$message.success(res.msg)
          this.initData(this.selectTopic?.id)
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 批量导入题目
    batchImportQuestionInfo(fileList) {
      const formData = new FormData();
      (fileList || []).forEach((item) => {
        formData.append('file', item.raw)
        formData.append('topicId', String(this.selectTopic.id || ''))
        formData.append('trainingId', String(this.trainingId))
        formData.append('userId', String(this.userId))
      })
      importAllSceneQuestions(formData).then((res) => {
        if (res.code === 200) {
          this.displayFileImport = false
          this.$message.success(res.msg)
          this.initData(this.selectTopic?.id)
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 上传校验
    uploadTestInfo(fileList) {
      const formData = new FormData();
      (fileList || []).forEach((item) => {
        formData.append('file', item.raw)
        formData.append('topicId', String(this.selectTopic.id || ''))
        formData.append('trainingId', String(this.trainingId))
        formData.append('userId', String(this.userId))
      })
      checkImportAllSceneQuestions(formData).then(async(res) => {
        if (res.code === 200) {
          this.displayFileImport = false
          this.$message.success(res.msg)
          if (this.selectTopic) {
            this.showTestPaperList = [this.selectTopic.id]
          }
          this.isCheckTest = true
          this.checkTestPaper = res.data || []
          this.testPaperVisible = true
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 环境配置信息窗口关闭
    handleConfigClose() {
      this.displayFileImport = false
    },
    handleConfigSuccess(item) {
      this.initData(this.currentCollapseKey)
    },
    getJudgesName(row) {
      if (row.questionJudgeDtoList && row.questionJudgeDtoList.length) { return row.questionJudgeDtoList.map(v => v.judgeName || '').join(',') }
      return '--'
    },
    setTaskTime(data) {
      if (data.createTime && data.endTime) {
        return `${data.createTime} - ${data.endTime}`
      }
      return '--'
    },

    // 用户手册
    handleAddHandBook(item) {
      this.selectTopic = item
      this.handbookUpload = true
    },

    handlehandbookClose() {
      this.handbookUpload = false
    },

    // 上传培训资料
    handlehandbookSubmit(fileList) {
      const formData = new FormData();
      (fileList || []).forEach((item) => {
        formData.append('df', item.raw)
        formData.append('topicId', String(this.selectTopic?.id || ''))
        formData.append('trainingId', String(this.trainingId))
        formData.append('userName', this.userName)
      })
      uploadTrainFiles(formData).then((res) => {
        if (res.code === 200) {
          this.handbookUpload = false
          this.$message.success(res.msg)
          this.initData(this.currentCollapseKey)
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    // 删除培训资料
    deleteHandBook(item, index, row) {
      const params = {
        fileName: row.attachmentName || '',
        topicId: item?.id || ''
      }
      this.$open('删除确认', '确认删除该文件？', () => {
        deleteTrainFiles(params).then((res) => {
          if (res.code === 200) {
            this.$message.success(res.msg)
            this.initData(this.currentCollapseKey)
          } else {
            this.$message.error(res.msg)
          }
        })
      })
    },
    previewHandbook(item, index, row) {
      const params = {
        filePath: row.type == 1 ? row.ossUrl : row.localUrl,
        flag: true
      }
      downloadTrainFiles(params).then((res) => {
        const { data, fileName } = res
        if (data.type === 'application/json') { return this.$message.error('文件导出异常，请联系管理员') }
        const fileUrl = window.URL.createObjectURL(
          new Blob([data], { type: 'application/pdf' })
        )
        window.open(`${fileUrl}#filename=${fileName}`, '_blank')
      })
    },
    handleImportTest(item) {
      this.selectTopic = item
      this.fileImportInfo.type = 'test'
      this.fileImportInfo.title = '上传校验'
      this.fileImportInfo.label = '选择文件'
      this.displayFileImport = true
    },
    handleBatchImportTest(item) {
      this.selectTopic = item
      this.fileImportInfo.type = 'batch-test'
      this.fileImportInfo.title = '批量导入题目'
      this.fileImportInfo.label = '选择文件'
      this.displayFileImport = true
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  height: 100%;
  padding: 0 24px;
  overflow: auto;
}
.personnel-config {
  height: 100%;
  .personnel-config-content {
    border-top: 1px solid #666666;
    padding-bottom: 24px;
    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      margin-bottom: 16px;
      .content-title {
        height: 36px;
        line-height: 36px;
        font-size: 18px;
        font-weight: bolder;
      }
    }
    .content-main {
      width: 100%;
      // 课题状态-配置中
      .item-status-1 {
        ::v-deep .el-collapse-item__header {
          background-color: #09B28E;
          // background-color: #4a7081;
          color: #ffffff;
        }
      }
      // 课题状态-配置完成
      .item-status-2 {
        ::v-deep .el-collapse-item__header {
          background-color: #09B28E;
          color: #ffffff;
        }
      }
    }
    .content-footer {
      margin-top: 16px;
      text-align: center;
    }
  }
}
.title-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  .title-content-item {
    width: 20%;
    .title-value {
      margin-left: 2px;
    }
    .title-value-1 {
      color: #F56C6C;
    }
  }
  .title-btn {
    text-align: right;
  }
}

.handbook-info {
  ::v-deep .el-table__header {
    // display: none;
  }
  ::v-deep .el-button {
    padding: 8px 16px;
  }
}
.default-content {
  width: 100%;
  border-top: 1px solid rgb(228, 228, 228);
  padding: 16px;
  ::v-deep .el-button {
    padding: 0;
  }
  .scene-list {
    padding: 8px 24px;
    display: flex;
    justify-content: space-between;
    border-top: 1px solid rgb(228, 228, 228);
    border-left: 1px solid rgb(228, 228, 228);
    border-right: 1px solid rgb(228, 228, 228);
    background-color: #fafafa;
    margin-top: 16px;
    &:first-child {
      // border-top: none;
    }
  }
  .setting-info {
    margin: 12px 0;
    ::v-deep .el-table td.el-table__cell,
    ::v-deep .el-table th.el-table__cell.is-leaf {
      border-bottom: 1px solid #ebeef5;
      border-right: 1px solid #ebeef5;
      padding: 0;
    }
    ::v-deep .el-table .cell {
      padding: 0;
    }
    .setting-list {
      height: 44px;
      box-sizing: border-box;
      border-bottom: 1px solid #ebeef5;
      display: flex;
      justify-content: center;
      align-items: center;
      &:last-child {
        border-bottom: none;
      }
    }
  }
  .topic-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #d5d2d2;
    padding: 8px 6px;
    .topic-title-btn {
      ::v-deep .el-button {
        padding: 0 16px;
        height: 30px;
      }
    }
  }
  .topic-info {
    .topic-info-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #ffffff;
      padding: 8px 16px;
      margin-top: 16px;
      color: #09b28e;
      ::v-deep .el-button {
        padding: 0 16px;
      }
    }
    .topic-info-duration {
      padding: 0 16px 8px 16px;
      .duration-item {
        display: flex;
        align-items: baseline;
        .duration-item-label {
          white-space: nowrap;
        }
        .duration-item-value {
          word-break: break-all;
          line-height: 16px;
        }
      }
    }
  }
}
.topic-info-footer {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      ::v-deep .el-button {
        padding: 0 16px;
      }
    }
::v-deep .test-paper-dialog {
  .el-dialog__body {
    height: calc(100% - 56px);
    background-color: #f1f8ff;
    overflow: auto;
  }
}
.dialog-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .title-button {
    color: #09b28e;
    font-size: 18px;
    cursor: pointer;
  }
}
</style>
