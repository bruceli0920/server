<template>
  <el-dialog
    title="实验评分"
    :visible.sync="dialogRating"
    append-to-body
    width="30%"
    :before-close="handleClose"
  >
    <div>实操人员：实验人1</div>
    <div>实操场景：块存储快速入门</div>
    <div class="center">
      <div>
        对游戏玩家来说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有
        保障的联机加速服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。对游戏玩家来
        说，无论是团队FPS、MOBA竞技还是生存类游戏，稳定、低延迟是获胜的关键。我们准备了有保障的联机加速
        服务，让玩家们在每场游戏竞技中斩获高分。我们不止于认真，更在乎你的输赢。
      </div>
      <div>
        涉及的云产品:
        <input type="text" />
      </div>
      <div>
        <span>指标：</span>
        <span>连接数： 4</span>
        <span>当前连接数： 3</span>
      </div>
    </div>
    <div>
      评分:
      <input type="text" />
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" @click="confirm">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import basePagination from '@/components/basePagination/basePagination'
import mainLayout from '@/components/mainLayout/mainLayout'
import api from '@/api/group'

export default {
  name: 'personnel',
  props: ['currentGroup', 'dialogRating'],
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

    handleClose() {
      this.$emit('closeRating')
    },
    confirm() {},
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';

::v-deep .el-dialog__header {
  border-bottom: none;
  font-family: PingFangSC, PingFang SC;
  font-weight: 400;
  font-size: 14px;
  color: #333333;
  line-height: 28px;
  text-align: left;
  font-style: normal;
}
div {
  margin: 20px 0px;
}
.center {
  font-family: PingFangSC, PingFang SC;
  font-weight: 400;
  font-size: 14px;
  color: #333333;
  line-height: 28px;
  text-align: left;
  font-style: normal;
}
</style>
