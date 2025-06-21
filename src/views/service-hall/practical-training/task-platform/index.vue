<template>
  <div v-loading="loading" class="task-platform">
    <div class="list-main">
      <template v-if="lists && lists.length">
        <div v-for="item,index in lists" :key="item.id" class="list-item" :class="[(index + 1) % 5 === 0 ? 'row-last-item' : '', `list-item-${item.trainingState || 1}`]">
          <div class="item-top" :class="[`item-top-${item.trainingState || 1}`]">
            <div class="info-name">
              <el-tooltip effect="light" :content="`活活动介：${ item.describes || '--' }`" placement="top-start">
                <template #content>
                  <div class="item-tooltip">
                    {{ item.trainingName || '--' }}
                  </div>
                </template>
                <span>{{ item.trainingName || '--' }}</span>
              </el-tooltip>
            </div>
            <div class="info-date">活动时间：{{ setDate(item.startTime) }} - {{ setDate(item.endTime, 'MM月DD日') }}</div>
          </div>
          <div class="item-center">
            <el-tooltip effect="light" :content="`活活动介：${ item.describes || '--' }`" placement="top-start">
              <template #content>
                <div class="item-tooltip">
                  活活动介：{{ item.describes || '--' }}
                </div>
              </template>
              <div class="item-center-desc">活活动介：{{ item.describes || '--' }}</div>
            </el-tooltip>
          </div>
          <div class="item-bottom" :class="[`item-bottom-${item.trainingState || 1}`]">
            <div class="item-bottom-org">组织单位：{{ item.unitName || '--' }}</div>
            <div class="item-bottom-date">截止时间：{{ setDate(item.expirationTime) }}</div>
            <div class="info-status" :class="[`info-status-${item.trainingState || 1}`]" @click="handleClick(item)">{{ getStatuLabel(item.trainingState) }}</div>
          </div>
        </div>
      </template>
      <div v-else class="list-empty">暂无数据</div>
    </div>
    <el-dialog
      v-if="visibleSignUp"
      title="活动报名"
      :visible.sync="visibleSignUp"
      width="35%"
      :modal="true"
    >
      <ex-form
        ref="systemForm"
        :fields="searchFields"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        :rules="rules"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="visibleSignUp = false">取 消</el-button>
        <el-button type="primary" @click="handleCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { queryActivitiesApi, enterActivityApi } from '@/api/home'
import { mapGetters } from 'vuex'
import dayjs from 'dayjs'

// 1.报名中 2.已报名 3.参与中 4.已结束 5.未通过活动
const statusList = [
  { value: 1, label: '报名中' },
  { value: 2, label: '已报名' },
  { value: 3, label: '参与中' },
  { value: 4, label: '已结束' },
  { value: 5, label: '未通过活动' }
]
const validatePhone = (rule, value, callback) => {
  const phoneReg = /^1[3|4|5|6|7|8|9][0-9]{9}$/g
  if (!value) {
    callback()
  }
  if (!phoneReg.test(value)) {
    // callback(new Error('请输入正确的手机号码'))
    callback()
  } else {
    callback()
  }
}
export default {
  components: {},
  data() {
    return {
      lists: [],
      loading: false,
      visibleSignUp: false,
      searchFields: [
        {
          prop: 'userUnitId',
          label: '单位',
          minWidth: '220',
          type: 'input',
          options: [],
          config: { filterable: true },
          disabled: true
        },
        { prop: 'account', label: '账号', minWidth: '180', type: 'input', disabled: true },
        { prop: 'userName', label: '姓名', minWidth: '180', type: 'input', disabled: true },
        {
          prop: 'userPhone',
          label: '手机号',
          minWidth: '180',
          type: 'input',
          config: { maxlength: 11 },
          disabled: true
        }
      ],
      searchData: {
        userUnitId: '',
        account: '',
        userName: '',
        userPhone: ''
        // userId: '',
        // userUnit: '',
      },
      rules: {
        userUnitId: [
          { required: true, message: '请选择单位', trigger: 'change' }
        ],
        account: [{ required: true, message: '请填写账号', trigger: 'blur' }],
        userName: [{ required: true, message: '请填写姓名', trigger: 'blur' }],
        userPhone: [
          // { required: true, message: '请填写手机号码', trigger: 'input' },
          { validator: validatePhone, trigger: ['blur'] }
        ]
      }
    }
  },
  computed: {
    ...mapGetters([
      'account',
      'userOrgName',
      'userOrgId',
      'userName',
      'userId',
      'phone'
    ]),
    isLogin() {
      return !!`${this.$store?.state?.user?.userId ?? ''}`
    }
  },
  created() {
    this.getActivityList()
  },
  methods: {
    getActivityList() {
      this.loading = true
      this.lists = []
      queryActivitiesApi({ account: this.account })
        .then((res) => {
          if (res.code === 200) {
            // 1.报名中 2.已报名 3.参与中 4.已结束 5.未通过活动 状态4和5不显示
            this.lists = (res.data || []).filter(v => v.trainingState && v.trainingState < 4)
          }
        })
        .finally(() => {
          this.loading = false
        })
      //   this.lists = Array.from({ length: 18 }, (i, id) => {
      //     return { id: id + 1 }
      //   })
    },
    setDate(dateStr, formatStr) {
      if (formatStr) {
        return dayjs(dateStr).format(formatStr)
      }
      return dayjs(dateStr).format('YYYY年MM月DD日') || '--年--月--日'
    },
    getStatuLabel(statu) {
      if (statu) {
        const statuObj = statusList.find(v => v.value === statu)
        return statuObj ? statuObj.label : '--'
      }
      return '--'
    },
    handleClick(item) {
      if (item.trainingState && item.trainingState === 1) {
        this.searchData.userUnitId = this.userOrgName
        this.searchData.account = this.account
        this.searchData.userName = this.userName
        this.searchData.userPhone = this.phone
        this.searchData.trainingId = item.id || ''
        this.visibleSignUp = true
      }
    },
    handleCommit() {
      const refNode = this.$refs?.systemForm?.getRef()
      refNode &&
        refNode.validate((val) => {
          if (val) {
            this.visibleSignUp = false
            const params = {
              // userUnitId: this.userOrgId,
              // account: this.account,
              // userName: this.userName,
              // userPhone: this.phone,
              // userId: this.userId,
              trainingId: this.searchData.trainingId
            }
            enterActivityApi(params).then((res) => {
              if (res.code === 200) {
                this.$message.success(res.msg)
                this.getActivityList()
              } else {
                this.$message.error(res.msg)
              }
            })
          }
        })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "~@/styles/variables.scss";
$color1: rgba(9, 178, 142, 0.9);
$color2: #909399;
$color3: #E6A23C;
.task-platform {
    width: 100%;
    height: 100%;
    padding: 8px;
    overflow: auto;
    .list-main {
      height: 100%;
      width: 100%;
      .list-item {
        position: relative;
        width: calc((100% - 4 * 20px) / 5);
        min-width: 320px;
        margin-bottom: 16px;
        margin-right: 16px;
        padding: 0;
        display: inline-flex;
        flex-direction: column;
        justify-content: space-between;
        border: 1px solid #E4E7ED;
        &.row-last-item {
          margin-right: 16px;
        }
        &.list-item-1 {
          // border-color: $color1;
        }
        &.list-item-2 {
          // border-color: $color2;
        }
        &.list-item-3 {
          // border-color: $color3;
        }
        .item-top {
          background-color: $color1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 8px;
          &.item-top-1 {
            // background-color: $color1;
          }
          &.item-top-2 {
            // background-color: $color2;
          }
          &.item-top-3 {
            // background-color: $color3;
          }
          .info-name {
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            span {
              text-overflow: ellipsis;
              white-space: nowrap;
              overflow: hidden;
              padding: 4px 8px;
            }
          }
          .info-date {
            height: 28px;
            line-height: 28px;
            font-size: 14px;
            text-align: center;
            color: #ffffff;
            background: rgb(255, 255, 255, 0.4);
            border-radius: 10px;
          }
        }
        .item-center {
          position: relative;
          height: 40px;
          margin: 6px;
          line-height: 22px;
          /*将元素内部的子元素按照垂直方向排列*/
          display: -webkit-box;
          -webkit-box-orient: vertical;
          overflow: hidden;
          /*设置盒子高度*/
          // height: 100%;
          -webkit-line-clamp: 2; // 限制元素内部的文本行数。
          text-overflow: ellipsis; // 将超出元素高度的文本内容显示为省略号
          color: #606266;
          font-size: 14px;
          .item-center-desc {
            height: 100%;
          }
        }
        .item-bottom {
          position: relative;
          height: 48px;
          padding: 4px 8px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-top: 1px solid #E4E7ED;
          color: $color1;
          font-size: 14px;
          &.item-bottom-1 {
            // border-top: 1px solid $color1;
            color: $color1;
          }
          &.item-bottom-2 {
            // border-top: 1px solid $color2;
            color: $color2;
          }
          &.item-bottom-3 {
            // border-top: 1px solid $color3;
            color: $color3;
          }
          .item-bottom-org {
            color: $color1;
          }
          .item-bottom-date {
            color: #F56C6C;
          }
          .info-status {
            position: absolute;
            bottom: 4px;
            right: 8px;
            border: 1px solid $color1;
            padding: 4px 12px;
            color: $color1;
            border-radius: 4px;
            cursor: pointer;
            background-color: #F2F6FC;
            &.info-status-1 {
              border-color: $color1;
              color: $color1;
            }
            &.info-status-2 {
              border-color: $color2;
              color: $color2;
              cursor: not-allowed;
            }
            &.info-status-3 {
              border-color: $color3;
              color: $color3;
              cursor: not-allowed;
            }
          }
        }
      }
      .list-empty {
        height: 260px;
        line-height: 260px;
        text-align: center;
        color: #606266;
      }
    }
}
.item-tooltip {
  max-width: 340px;
  overflow: auto;
  line-height: 18px;
  color: #606266;
}
</style>
