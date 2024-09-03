<template>
  <main-layout>
    <div class="back">
      <span class="el-icon-back" @click="handleBack">返回</span>
    </div>
    <div class="header">
      <div class="item">
        <div>评分考题总数</div>
        <div>64题</div>
      </div>
      <div class="item" v-if="flag">
        <div class="classItem">
          <div>
            <div>未开始</div>
            <div>2题</div>
          </div>
          <div>
            <div>进行中</div>
            <div>33题</div>
          </div>
          <div>
            <div>已结束</div>
            <div>29题</div>
          </div>
        </div>
      </div>
      <div class="item">
        <div>未打分</div>
        <div>40题</div>
      </div>
      <div class="item" v-if="!flag">
        <el-button class="button-append" type="primary">完成评分</el-button>
      </div>
    </div>
    <el-table
      ref="multipleTable"
      :data="tableData"
      max-height="640"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="index" label="姓名" width="120"></el-table-column>
      <el-table-column prop="user_nick_name" label="实验场景" width="300"></el-table-column>
      <el-table-column prop="effect_time" label="开始时间"></el-table-column>
      <el-table-column prop="expire_time" label="结束时间"></el-table-column>
      <el-table-column prop="bastion_nick" label="分数">
        <template slot-scope="scope">
          <div v-if="scope.row.bastion_nick&&!flag">{{ scope.row.bastion_nick }}</div>
          <el-button
            v-if="!scope.row.bastion_nick&&!flag"
            class="button-append"
            type="primary"
            @click="makeScore"
          >评分</el-button>
          <el-button
            v-if="!scope.row.bastion_nick&&flag"
            class="button-append"
            type="primary"
            @click="lookDetail"
          >详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <base-pagination slot="footer" @changePage="changePage" @changeSize="changeSize" :total="total"></base-pagination>
    <template v-if="dialogRating">
      <operational-rating :dialogRating="dialogRating" @closeRating="closeRating"></operational-rating>
    </template>
    <template v-if="dialogDetail">
      <score-detail :dialogDetail="dialogDetail" @closeDetail="closeDetail"></score-detail>
    </template>
  </main-layout>
</template>

<script>
import basePagination from '@/components/basePagination/basePagination'
import mainLayout from '@/components/mainLayout/mainLayout'
import api from '@/api/group'
import OperationalRating from './dialog/operationalRating.vue'
import ScoreDetail from './dialog/scoreDetail.vue'

export default {
  name: 'judgesAppraisal',
  props: ['currentGroup'],
  components: {
    basePagination,
    mainLayout,
    OperationalRating,
    ScoreDetail,
  },
  data() {
    return {
      total: 0,
      flag: true,
      options: [],
      selectData: [],
      value: '',
      dialogRating: false,
      dialogDetail: false,
      tableData: [
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '远程访问ECS实例并部署应用/建立RDS', //用户昵称
          role_name: '普通', //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
          bastion_nick: '',
        },
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '远程访问ECS实例并部署应用/建立RDS', //用户昵称
          role_name: '普通', //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
          bastion_nick: 90,
        },
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '远程访问ECS实例并部署应用/建立RDS', //用户昵称
          role_name: '普通', //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
          bastion_nick: 0,
        },
      ],
      dialogStatus: false,
      pageNum: '1',
      dialogLeadStatus: false,
      uploadUrl: '',
      filePactList: [],
      myHeaders: null,
      parmas: {
        id: null, //用户id
        roleId: null, //用户角色id（通过角色接口获取）
        roleName: null, //角色名称
      },
    }
  },

  mounted() {
    this.queryUserGroups()
    this.uploadUrl = process.env.VUE_APP_BASE_API + '/excel/import'
  },

  methods: {
    //群组管理页面列表查询
    async queryUserGroups() {
      const { msg, code, data } = await api.queryUserGroups(this.pageNum)
      if (code === 200) {
        this.options = data.list
        this.value = this.currentGroup.id // 群组回显示
        this.getUserList(this.value, this.pageNum)
        this.getRoles()
      } else {
        this.options = []
        this.$message.error(msg)
      }
    },

    // 获取所有角色列表
    async getRoles() {
      const { msg, code, data } = await api.findAllRole(this.pageNum)
      if (code === 200) {
        this.roleList = data.list
      } else {
        this.roleList = []
        this.$message.error(msg)
      }
    },

    // 选择群组
    handleChange(val) {
      const id = this.options.find((item) => item.id === val)
      this.getUserList(id)
    },

    // 获取人员列表
    async getUserList(groupId, pageNum) {
      const { code, data } = await api.queryUserInfo(groupId, pageNum)
      if (code === 200) {
        this.tableData = data.list
        this.total = data.total
      } else {
        this.tableData = []
      }
    },
    handleClick() {
      this.dialogStatus = true
    },
    closeDialog() {
      this.dialogStatus = false
      this.dialogLeadStatus = false
    },
    resetList() {
      this.getUserList(this.value, this.pageNum)
    },
    changePage(page) {
      this.pageNum = page
      this.getUserList(this.value, this.pageNum)
    },
    changeSize(size) {
      this.getUserList(this.value, this.pageNum)
    },
    handleSelectionChange(val) {
      this.selectData = val
    },
    handleClose() {
      this.$emit('closeAppraisal')
    },
    makeScore() {
      this.dialogRating = !this.dialogRating
    },
    closeRating() {
      this.dialogRating = !this.dialogRating
    },
    lookDetail() {
      this.dialogDetail = !this.dialogDetail
    },
    closeDetail() {
      this.dialogDetail = !this.dialogDetail
    },
    handleBack() {
      this.$emit('changeAppraisal')
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100px;
  text-align: center;
  border-radius: 2px;
  border: 1px solid #eeeeee;
  margin-bottom: 10px;
  .item {
    width: calc(100% / 3);
    // height: 100%;
    // border-right: 1px solid #d8d8d8;
    // div {
    //   margin-bottom: 10px;
    // }
    .classItem {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
::v-deep .el-table .el-button {
  padding: 10px !important;
  
}
.back {
  height: 60px;
  line-height: 60px;
  cursor: pointer;
  color: $brandColor;
  span {
    // margin-right: 2px;
  }
}
</style>
