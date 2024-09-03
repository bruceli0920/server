<template>
  <main-layout>
    <div class="back">
      <span class="el-icon-back" @click="handleBack">返回</span>
    </div>
    <el-table
      ref="multipleTable"
      :data="tableData"
      max-height="640"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="index" label="排名" width="120"></el-table-column>
      <el-table-column prop="user_nick_name" label="头像" width="300">
        <template slot-scope="scope">
          <div class="photo">
            {{ scope.row.user_nick_name }}
            <img src="~@/assets/image/icon_crown.png" alt />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="effect_time" label="姓名"></el-table-column>
      <el-table-column prop="expire_time" label="分数"></el-table-column>
      <el-table-column prop="bastion_nick" label="耗时"></el-table-column>
    </el-table>
  </main-layout>
</template>

<script>
import basePagination from '@/components/basePagination/basePagination'
import mainLayout from '@/components/mainLayout/mainLayout'
import api from '@/api/group'

export default {
  name: 'scoreRanking',
  props: ['currentGroup'],
  components: {
    basePagination,
    mainLayout,
  },
  data() {
    return {
      total: 0,
      options: [],
      selectData: [],
      value: '',
      tableData: [
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '张', //用户昵称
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
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '李', //用户昵称
          role_name: '普通', //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
          bastion_nick: 2,
        },
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: '测试1', //群组名称
          user_name: '张三', //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: '郑', //用户昵称
          role_name: '普通', //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
          bastion_nick: 1,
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

    handleBack() {
      this.$emit('changeFlag')
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';
.photo {
  position: relative;
  width: 48px;
  height: 48px;
  background: #eeeeee;
  border-radius: 50%;
  text-align: center;
  line-height: 48px;
  border: 1px solid #d8d8d8;
  img {
    position: absolute;
    right: -9px;
    top: -1px;
    width: 20px;
    height: 18px;
  }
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
