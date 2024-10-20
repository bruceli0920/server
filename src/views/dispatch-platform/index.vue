<template>
  <div class="container">
    <div class="container-title">
      {{ trainingName }}
    </div>
    <div class="header">
      <!-- <div class="bg"><img class="headerbg" :src="headerImg"></div> -->
      <div class="left">
        <img src="@/assets/image/initial.svg" class="company-logo">
        <div class="company-title">实训调度台</div>
      </div>
      <div class="right">
        <div class="radios">
          <div class="label">负责人：</div>
          <el-radio-group v-model="radioValue" @input="handleRadioChange">
            <el-radio
              v-for="(radio, i) in radioList"
              :key="radio.index"
              :label="radio.index"
              :disabled="true"
            >{{ radio.name }}</el-radio>
          </el-radio-group>
        </div>
        <div class="curTime">
          <div class="label">当前时间：</div>
          <div class="time">{{ currentime }}</div>
        </div>
      </div>
    </div>
    <div class="content">
      <div class="leftWrapper">
        <div class="btn">
          <div class="btn-item">
            <el-button
              type="primary"
              :disabled="radioValue !== 1"
              @click="handlePop"
            >团队列表</el-button>
            <div class="btn-desc">
              <span class="btn-desc-item">总团队数：{{ teamTotal }}</span>
              <span class="btn-desc-item">已完成团队数：{{ teamCompleted }}</span>
            </div>
          </div>
          <el-button
            type="primary"
            @click="handleRefresh"
          >刷 新</el-button>
        </div>
        <div class="flowwrapper">
          <div
            v-for="(progress, idx) in stepProgressList"
            :key="idx"
            class="flowchart"
            :class="[`status-${getProgressStatus(progress)}`]"
          >
            <div class="titlewrapper">
              <div class="left">
                <div class="status">
                  <div class="label">状态：</div>
                  <div class="value">{{ progressStatus[progress.status] }}</div>
                </div>
                <div class="plat">
                  <!--   //平台类型：1-阿里侧；2-华为侧 -->
                  <div class="platlabel">云平台：</div>
                  <div class="platname">
                    {{
                      progress.platform == 1
                        ? "国网云(阿里)"
                        : progress.platform == 2
                          ? "国网云(华为)"
                          : "--"
                    }}
                  </div>
                </div>
                <div class="plat">
                  <div class="platlabel">团队：</div>
                  <div class="platname">{{ progress.userName || '--' }}</div>
                </div>
              </div>
              <div class="right">
                <div
                  v-if="progress.status == 1 || progress.status == 3"
                  class="itembtn"
                >
                  <el-button
                    v-if="radioValue == 1 && progress.status != 2"
                    type="primary"
                    @click="handleToggle(progress.id, progress.status)"
                  >{{
                    progress.status == 1
                      ? "紧急停止"
                      : progress.status == 3
                        ? "恢复执行"
                        : ""
                  }}</el-button>
                </div>
                <div class="item">
                  <div class="timeLabel">开始时间：</div>
                  <div class="timeItem">{{ progress.startTime || "--" }}</div>
                </div>
                <div class="item">
                  <div class="timeLabel">预计结束时间：</div>
                  <div class="timeItem">
                    {{ progress.expectedEndTime || "--" }}
                  </div>
                </div>

                <div class="item">
                  <div class="timeLabel">实际结束时间：</div>
                  <div class="timeItem">{{ progress.endTime || "--" }}</div>
                </div>
              </div>
            </div>
            <div class="stepswrapper">
              <div v-if="progress.status == 3" class="mask" />
              <Steps
                :step-list="progress.nodeVos"
                :status="progress.status"
                :platform="progress.platform"
                :right-list="rightList"
                :role-id="radioValue"
                :steps-id="progress.id"
                :third-drill-id="progress.thirdDrillId"
                @changebtnstatus="updateStepProgress"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="rightWrapper">
        <div class="title">保障人员</div>
        <!--  v-loading="guaranteeLoading" -->
        <div class="members">
          <div v-for="(groupItem) in guaranteeList" :key="groupItem.key" class="group-item">
            <div
              v-for="(guarantee) in groupItem.data"
              :key="guarantee.userId"
              class="item"
            >
              <div class="valueWrap">
                <div class="valueItem">
                  <div class="cuber" />
                  <div class="titleName">{{ guarantee.dispatchRoleName }}：</div>
                  <div class="name">{{ guarantee.userName }}</div>
                  <div class="phone">{{ guarantee.phone }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- <div class="container-footer">
      活动
    </div> -->
    <el-dialog title="请选择团队" :visible.sync="dialogVisible" width="40%">
      <span v-loading="traineeListLoading">
        <el-checkbox-group v-model="checkList" @change="handleCheckedChange">
          <el-checkbox
            v-for="(user, i) in traineesList"
            :key="user.userId"
            :label="user.userId"
          >{{ user.userName }}</el-checkbox>
        </el-checkbox-group></span>
      <span slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          :loading="updatetraineesLoading"
          @click="confirmUpdateTrainees"
        >确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="请先选择负责人"
      :show-close="false"
      :visible.sync="visible"
      width="40%"
    >
      <div class="radios">
        <span class="label">负责人：</span>
        <el-radio-group v-model="radioValue" @input="handleRadioChange">
          <el-radio
            v-for="(radio, i) in radioList"
            :key="radio.index"
            :label="radio.index"
          >{{ radio.name }}</el-radio>
        </el-radio-group>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmRadioValue">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import Steps from '@/views/components/step-progress'
import headerImg from '@/assets/image/headerbg.jpg'
import { popInfos, progressStatus } from './data.js'
import { Message } from 'element-ui'
import {
  getDispatcherList,
  getGuaranteeList,
  getDispatchTraineesList,
  updateTrainees,
  getDispatchDetails,
  getDispatcherRoleList,
  updateNodeStatus,
  bindingRole
} from '@/api/dispatchPlatform.js'
import { scaleScreen, resetScaleScreen } from '@/api/scalePlatform'
import dayjs from 'dayjs'
import _ from 'lodash'

import { mapGetters } from 'vuex'
// 状态码值
// NOT_START_YET(0, "未开始"),
// HAVE_IN_HAND(1, "进行中"),
// COMPLETED(2, "已完成"),
// SUSPEND(3, "暂停");
const weekList = [
  '星期日',
  '星期一',
  '星期二',
  '星期三',
  '星期四',
  '星期五',
  '星期六'
]

const sourceGuaranteeList = [
  { key: 1, data: [] },
  { key: 2, data: [] },
  { key: 3, data: [] },
  { key: 4, data: [] },
  { key: 5, data: [] },
  { key: 6, data: [] }
]
export default {
  name: 'Platform',
  components: { Steps },
  data() {
    return {
      //
      visible: true,
      // confirmRadioVal: false,
      //
      currentime: '--',
      currentTimer: null,
      radioValue: null,
      radioList: [],
      // 新增人员列表弹窗
      dialogVisible: false,
      traineesList: [], // 新增人员
      traineeListLoading: false,
      checkList: [],
      checkedAndClosedFlag: false,
      updatetraineesLoading: false,
      // 保障人员列表
      guaranteeLoading: false,
      guaranteeList: [],
      // 步骤条相关
      // popFlag: null,
      stepProgressList: [], // s
      allStepProgressList: [],
      stepList: [],
      curStep: null,
      rightList: [],
      // 权限节点
      popInfos,
      nodePopVisible: false,
      progressStatus,
      headerImg,
      BZTimer: null,
      BZTimerFlag: false,
      updateStepsTimer: false,
      trainingName: '--', // 活动名称
      teamTotal: 0, // 团队总数
      teamCompleted: 0 // 已完成团队数
    }
  },

  computed: {
    trainingId() {
      return this.$route?.query?.trainingId
    },
    stepLists() {
      return []
    },

    ...mapGetters([
      // "userOrgName",
      // "userName",
      // "nowRoleId",
      // "userOrgId",
      'userId'
    ])
  },
  watch: {},
  mounted() {
    this.setScaleScreen()
    window.addEventListener('resize', this.setScaleScreen)
    this.initData()
  },
  beforeDestroy() {
    this.resetScaleScreen()
    // 清除定时任务
    if (this.currentTimer) clearInterval(this.currentTimer)
    if (this.BZTimer) clearInterval(this.BZTimer)
    if (this.updateStepsTimer) clearInterval(this.updateStepsTimer)
  },
  methods: {
    setScaleScreen() {
      scaleScreen()
    },
    // 右上角当前时间
    setCurrentTime(currentTime) {
      if (this.currentTimer) {
        clearInterval(this.currentTimer)
      }
      let currentTimeDayjs = currentTime ? dayjs(currentTime) : dayjs()
      this.currentTimer = setInterval(() => {
        this.currentime = currentTimeDayjs.format('YYYY-MM-DD') + `  ` + currentTimeDayjs.format('HH:mm:ss')
        currentTimeDayjs = currentTimeDayjs.add(1, 's')
      }, 1000)
    },

    updateSteps() {
      if (this.updateStepsTimer) {
        clearInterval(this.updateStepsTimer)
      }
      this.updateStepsTimer = setInterval(() => {
        this.fetchDispatchDetails()
      }, 5000)
    },
    updateGuaranteeList() {
      if (this.BZTimer) {
        clearInterval(this.BZTimer)
      }
      this.BZTimer = setInterval(() => {
        if (this.BZTimerFlag) {
          this.fetchGuaranteeList()
        } else {
          // this.bindingRoleFunc();
        }
      }, 5000)
    },

    // 获取保障人员列表getGuaranteeList
    fetchGuaranteeList() {
      this.guaranteeLoading = true
      const params = {}
      getGuaranteeList(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          this.guaranteeLoading = false
          if (code === 200) {
            this.guaranteeList = this.setGroupGuaranteeList(data)
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          this.guaranteeLoading = false
        })
    },
    setGroupGuaranteeList(data = []) {
      const list = _.cloneDeep(sourceGuaranteeList)
      data.forEach(v => {
        const selectGroup = list.find(i => i.key === v.dispatchRole)
        selectGroup && selectGroup.data?.push(v)
      })
      return list.filter(v => v.data?.length) || []
    },
    // 获取负责人角色列表
    fetchDispatcherList() {
      // this.guaranteeLoading = true;
      const params = {}
      getDispatcherList(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          // this.guaranteeLoading = false;
          if (code === 200) {
            this.radioList = data || []
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          // this.guaranteeLoading = false;
        })
    },

    async handleRadioChange(val) {
      // console.log(val, this.radioValue);
      if (this.radioValue) {
        this.fetchDispatcherRoleList()
        await this.bindingRoleFunc()
        this.fetchGuaranteeList()
      }
      if (this.radioValue == 2 || this.radioValue == 5) {
        this.stepProgressList = this.allStepProgressList.filter(
          (p) => p.platform == 1
        )

        // console.log(this.stepProgressList);
      } else if (this.radioValue == 3 || this.radioValue == 6) {
        this.stepProgressList = this.allStepProgressList.filter(
          (p) => p.platform == 2
        )
      } else {
        this.stepProgressList = this.allStepProgressList
      }
      this.stepProgressList = this.sortList(this.stepProgressList)
      this.fetchDispatchDetails()
      this.fetchGuaranteeList()
    },

    confirmRadioValue() {
      if (!this.radioValue) {
        Message.warning('请优先选择负责人')
        return
      }
      this.visible = false
    },

    // 获取新增人员列表getDispatchTraineesList
    fetchDispatchTraineesList() {
      this.traineeListLoading = true
      // const params = {};
      getDispatchTraineesList(this.trainingId)
        .then((res) => {
          const { msg, code, data } = res || {}
          this.traineeListLoading = false
          if (code === 200) {
            this.traineesList = data || []
            const _checkList = data
              ?.filter((v) => v.choiceStatus == 1)
              ?.map((item) => item.userId)
            this.checkList = _checkList
            if (_checkList?.length) {
              this.fetchDispatchDetails()
            }
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          this.traineeListLoading = false
        })
    },
    async handlePop() {
      this.dialogVisible = true
    },
    handleCheckedChange(val) {
      // console.log(val);
      this.checkList = val
    },
    // 确认新增人员列表
    confirmUpdateTrainees() {
      this.updatetraineesLoading = true
      const params = { trainingId: this.trainingId, userIds: this.checkList }
      updateTrainees(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          this.updatetraineesLoading = false
          console.log(22)
          if (code == 200) {
            console.log(111)
            this.fetchDispatchDetails()
            Message.success(msg)
            this.dialogVisible = false
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          this.updatetraineesLoading = false
        })
    },

    // 步骤条详情-获取调度详情getDispatchDetails
    fetchDispatchDetails() {
      // this.guaranteeLoading = true;
      if (!this.radioValue) return
      const params = { trainingId: this.trainingId, userIds: this.checkList, platform: '', dispatcherType: this.radioValue }
      getDispatchDetails(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          // this.guaranteeLoading = false;
          if (code === 200) {
            // console.log(data);
            const stepProgressList = data?.infoVoList || []
            this.setCurrentTime(data.currentTime) // 设置当前时间
            this.trainingName = data?.trainingName || '--'
            this.teamTotal = data?.totalTarinees || 0 // 团队总数
            this.teamCompleted = data?.endedTarinees || 0 // 已完成团队数
            this.stepProgressList = stepProgressList
            this.stepProgressList = this.sortList(this.stepProgressList)
            this.allStepProgressList = stepProgressList
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          // this.guaranteeLoading = false;
        })
    },
    // 角色权限
    fetchDispatcherRoleList() {
      if (this.radioValue) {
        getDispatcherRoleList(this.radioValue)
          .then((res) => {
            const { msg, code, data } = res || {}
            // this.guaranteeLoading = false;
            if (code === 200) {
              this.rightList = data

              // const midStepist = data || [];
            } else {
              Message.warning(msg)
            }
          })
          .catch(() => {
            // this.guaranteeLoading = false;
          })
      }
    },

    updateStepProgress(params) {
      updateNodeStatus(params)
        .then((res) => {
          const { msg, code, data } = res || {}
          // this.guaranteeLoading = false;
          if (code === 200) {
            this.fetchDispatchDetails()
            Message.success(msg)
          } else {
            Message.warning(msg)
          }
        })
        .catch(() => {
          // this.guaranteeLoading = false;
        })
    },

    bindingRoleFunc() {
      this.BZTimerFlag = false
      const params = { dispatchRole: this.radioValue, userId: this.userId }
      if (this.radioValue) {
        bindingRole(params)
          .then((res) => {
            const { msg, code, data } = res || {}
            // this.guaranteeLoading = false;
            if (code === 200) {
              this.BZTimerFlag = true
              // Message.success(msg);
            } else {
              Message.warning(msg)
              this.BZTimerFlag = false
            }
          })
          .catch(() => {
            this.BZTimerFlag = false
            // this.guaranteeLoading = false;
          })
      }
    },

    handleToggle(id, status) {
      // 紧急停止：3   恢复：1

      let _status
      if (status == 1) {
        _status = 2
        // this.popFlag = true;
      } else if (status == 3) {
        _status = 1
        // this.popFlag = false;
      }

      const params = {
        id,
        status: _status
      }
      this.$open('提示', '是否紧急停止', () => {
        this.updateStepProgress(params)
      })
    },

    // openNodePop(nodeCode) {
    //   this.openNodePop = true;
    // },

    // 重置屏幕放缩比例
    resetScaleScreen() {
      window.removeEventListener('resize', this.setScaleScreen)
      resetScaleScreen()
    },
    getProgressStatus(progress) {
      if (progress.status === 2) {
        // 查询未完成的节点
        const selectNode = progress.nodeVos?.find(v => !v.nodeStatus || v.nodeStatus === 0)
        return selectNode ? 3 : progress.status
      }
      return progress.status
    },
    sortList(list) {
      const arr = list.map(v => {
        let sortIndex = 9
        // 进行中
        if (v.status === 1) {
          sortIndex = 1
        }
        // 待开始
        if (v.status === 0) {
          sortIndex = 2
        }
        if (v.status === 2) {
          const selectNode = v.nodeVos?.find(v => v.nodeStatus === 0)
          if (selectNode) {
            // 紧急停止的
            sortIndex = 3
          } else {
            sortIndex = 4
          }
        }
        if (v.status === 3) {
          sortIndex = 9
        }
        return { ...v, sortIndex }
      })
      return arr.sort((a, b) => a.sortIndex - b.sortIndex)
    },
    handleRefresh() {
      this.fetchDispatchDetails()
    },
    async initData() {
      await this.bindingRoleFunc()
      this.fetchDispatcherList() // 负责人列表
      // this.fetchGuaranteeList(); //保障人员列表
      this.updateGuaranteeList()
      await this.fetchDispatchTraineesList()
      this.fetchDispatchDetails()
      this.fetchDispatcherRoleList()
      this.updateSteps()
    }
  }
}
</script>

<style lang="scss" scoped>
$background-color: #0f151f;
$background-main-color: #0f837a;
$border-color: #09b28e;
$border-bottom-color: #757576;
$steps-bg-color: #2b2d38;

.container {
  // background: $background-color;
  width: 100%;
  height: 100%;
  color: #fffffe;
  .container-title {
    font-size: 24px;
    font-weight: 600;
    height: 50px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: flex-end;
  }
  .header {
    padding: 10px 20px;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;
    // background-image: url("../../assets/image/headerbg.jpg");
    // background-repeat: no-repeat;
    // background-size: 50%;
    // background-position: left, right bottom;
    align-items: flex-end;
    position: relative;
    .bg {
      position: absolute;
      width: 633px;
      height: 27px;
      bottom: 42px;
    }
    .headerbg {
      width: 100%;
    }
    .left {
      // padding: 0px 10px 10px 36px;
      // width: 40%;
      font-size: 18px;
      min-width: 366;
      // background-image: url("../../assets/image/headerbg.jpg");
      // background-repeat: no-repeat;
      // background-size: 100%;
      // background-position: left, right bottom;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .company-logo {
          height: 56px;
          margin-right: 16px;
      }
      .company-title {
          height: 28px;
          line-height: 28px;
          align-self: flex-end;
      }
    }
    .right {
      padding: 30px 0 4px 20px;
      font-size: 18px;
      display: flex;
      flex-wrap: nowrap;
      flex-direction: row;
      justify-content: flex-end;
      align-items: center;

      // .radios {
      //   margin-right: 20px;
      //   ::v-deep.el-radio__label {
      //     color: #fffffe;
      //   }
      // }

      .radios {
        margin-right: 20px;
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-end;
        align-items: center;
        .label {
          min-width: 72px;
        }
        ::v-deep.el-radio-group {
          // display: flex;
          // flex-wrap: wrap;
          // flex: 1;
          // .el-radio {
          //   width: 25%;
          //   margin-bottom: 8px;
          // }
          .el-radio {
            // min-width: 108px;
            margin-right: 16px;
          }
          .el-radio__label {
            color: #fffffe;
            font-size: 14px;
          }
        }
        ::v-deep .el-radio__input.is-disabled.is-checked .el-radio__inner {
          background-color: #09B28E;
          border-color: #09B28E;
        }
      }
      .curTime {
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-end;
        align-items: center;
        .label {
          min-width: 90px;
        }
        .time {
          color: #09b28e;
        }
      }
    }
  }

  .content {
    height: calc(100% - 140px);
    padding: 0 20px 20px;
    display: flex;
    justify-content: space-between;
    position: relative;
    .leftWrapper {
      border: 1px solid $border-color;
      width: calc(100% - 22% - 20px);
      display: flex;
      flex-direction: column;
      .btn {
        padding: 20px 24px 10px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .btn-item {
          display: flex;
          align-items: center;
        }
        .btn-desc {
          margin-left: 20px;
          .btn-desc-item {
            margin-right: 32px;
          }
        }
        ::v-deep .el-button--primary.is-disabled,
        ::v-deep .el-button--primary.is-disabled:hover,
        ::v-deep .el-button--primary.is-disabled:focus,
        ::v-deep .el-button--primary.is-disabled:active {
          background-color: #C0C4CC;
          border-color: #C0C4CC;
        }
      }

      .flowwrapper {
        flex: 1;
        padding: 0 20px 20px;
        overflow: auto;
      }
      .flowchart {
        background: $steps-bg-color;
        border: 1px solid $border-color;
        margin-bottom: 30px;
        overflow: auto;
        padding: 0 12pxs;
        &.status-0 {
          background: #545963;
          border: 1px solid #909399;
        }
        &.status-1 {
          background: $steps-bg-color;
          border: 1px solid $border-color;
        }
        &.status-2 {
          background: #1b2b24;
          border: 1px solid $border-color;
        }
        &.status-3 {
          // background: #261b09;
          // border: 1px solid #E6A23C;
          background: #2d1111;
          border: 1px solid #ce1818;
        }
        &:last-child {
          margin-bottom: 0px;
        }
        .titlewrapper {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          font-size: 14px;
          border-bottom: 1px solid $border-bottom-color;
          .left {
            padding: 10px 0;
            display: flex;
            .status {
              display: flex;
            }
            .plat {
              margin-left: 24px;
              display: flex;
              .platlabel {
                color: #d4d118;
              }
            }
          }

          .right {
            // padding: 10px 0;
            display: flex;
            flex-wrap: nowrap;
            align-items: center;
            .itembtn {
              margin-right: 20px;
              .itembtn-it {
                margin-right: 10px;
              }
            }
            .item {
              display: flex;
              flex-wrap: nowrap;
            }
          }

          .timeItem {
            padding-right: 12px;
          }
        }

        .stepswrapper {
          min-height: 180px;
          padding: 25px 0;
          position: relative;
        }
        .mask {
          position: absolute;
          z-index: 2;
          width: 100%;
          height: 68%;
          background: rgba($color: #fff, $alpha: 0.5);
        }
      }
    }
    .rightWrapper {
      border: 1px solid $border-color;
      width: 22%;
      min-width: 320px;
      .title {
        padding: 16px 20px;
        font-size: 18px;
        border-bottom: 1px solid $border-bottom-color;
        text-align: center;
      }
      .members {
        padding: 20px;
        .group-item {
          margin-bottom: 12px;
          position: relative;
          &::before {
            content: ' ';
            display: block;
            position: absolute;
            width: 100%;
            height: 1px;
            background-color: #09b28e;
            top: 0;
            left: 0;
          }
        }
        .item {
          padding: 12px 0;
          display: flex;
          flex-wrap: nowrap;
          align-items: flex-start;

          .label {
            text-align: right;
            width: 80px;
            // margin-right: 12px;
          }
          .valueWrap {
            width: 100%;
            .valueItem {
              display: flex;
              align-items: center;
              .cuber {
                display: block;
                width: 12px;
                height: 12px;
                background: #09b28e;
                margin-right: 8px;
              }
              .titleName {
                margin-right: 12px;
                width: 32%;
                white-space: nowrap;
              }
              .name {
                margin-right: 12px;
                width: 32%;
                white-space: nowrap;
                text-align: center;
              }
              .phone {
                width: 30%;
                white-space: nowrap;
              }
            }
          }
        }
      }
    }
  }
  .container-footer {
    padding: 0 20px;
    height: 50px;
    text-align: center;
    padding-top: 24px;
    padding-bottom: 12px;
  }
  ::v-deep.el-dialog__wrapper {
    background-color: rgba($color: #fff, $alpha: 0.2);
  }
  ::v-deep.el-loading-mask {
    background-color: transparent;
  }
  ::v-deep .el-dialog {
    border: 2px solid $border-color;
    background: $background-color;
    min-width: 880px;

    .el-dialog__body {
      color: #fffffe;
      font-size: 22px;

      .radios {
        display: flex;
        flex-wrap: nowrap;
        align-items: flex-start;
        .label {
        }
      }
      .el-radio-group {
        display: flex;
        flex-wrap: wrap;
        flex: 1;
        .el-radio {
          width: 25%;
          margin-bottom: 12px;
        }
      }
      .el-radio__label {
        color: #fffffe;
        font-size: 20px;
      }
    }

    .el-checkbox__label {
      color: #fffffe;
    }
    .el-dialog__title {
      color: #fff;
    }
    .el-dialog__header {
      border-bottom: 1px solid $border-bottom-color;
    }

    .el-checkbox {
      width: 28%;
      padding: 12px 0;
    }
    .el-checkbox__input {
      // height: 20px;
      // width: 20px;
      .el-checkbox__inner {
        width: 18px;
        height: 18px;
      }
      .el-checkbox__inner::after {
        height: 12px;
        width: 5px;
        top: 0px;
        left: 6px;
      }
    }
    .el-checkbox__label {
      font-size: 22px;
    }
  }
}

/* 设置滚动条的宽度 */
::-webkit-scrollbar {
  width: 4px; /* 滚动条宽度 */
}

/* 设置滚动条轨道的背景颜色 */
::-webkit-scrollbar-track {
  background-color: #0f151f;
}

/* 设置滚动条滑块的背景颜色 */
::-webkit-scrollbar-thumb {
  background-color: $border-color;
  border-radius: 50%;
}

/* 设置滚动条滑块悬停时的背景颜色 */
::-webkit-scrollbar-thumb:hover {
  background-color: $border-color;
}
</style>
