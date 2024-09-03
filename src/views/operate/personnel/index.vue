<template>
  <main-layout>
    <div class="back">
      <span class="el-icon-back" @click="handleBack">返回</span>
    </div>
    <div class="dispose">
      <div style="display: flex; width: 0; flex: 1; margin-right: 40px">
        <div style="width: 40px; line-height: 32px">群组</div>
        <el-select
          v-model="value"
          placeholder="请选择"
          @change="handleChange"
          disabled
        >
          <el-option
            v-for="item in options"
            :key="item.id"
            :label="item.groupName"
            :value="item.id"
          ></el-option>
        </el-select>
      </div>
      <div style="display: flex">
        <el-button type="primary" @click="userExport" style="margin: 0 2px"
          >导出模板</el-button
        >
        <el-upload
          accept=".excel"
          class="upload-demo"
          :action="uploadUrl"
          :on-remove="handlePactRemove"
          :before-remove="beforeRemove"
          multiple
          :headers="myHeaders"
          :limit="1"
          :on-success="handlePactSuccess"
          :file-list="filePactList"
          :data="{ fileTypeId: 2 }"
          :before-upload="beforeAvatarUpload"
          :on-exceed="handleExceed"
        >
          <el-button size="small" type="primary">导入</el-button>
          <!-- <span class="explain">仅可上传一个文件，鼠标悬停可删除并重新上传。</span> -->
        </el-upload>
      </div>
    </div>
    <header style="margin: 20px 0">
      <div class="dispose">
        <div>
          <el-button type="primary" @click="handleClick">新建账号</el-button>
          <el-button type="primary" plain @click="handleDelete"
            >批量删除</el-button
          >
        </div>
        <div>
          <el-button type="primary" @click="handleRelease">环境释放</el-button>
        </div>
      </div>
    </header>
    <!-- 人员管理 -->
    <el-table
      ref="multipleTable"
      :data="tableData"
      max-height="500"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55"></el-table-column>
      <el-table-column label="账号" width="120">
        <template slot-scope="scope">{{ scope.row.user_name }}</template>
      </el-table-column>
      <el-table-column
        prop="user_nick_name"
        label="昵称"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="effect_time"
        label="账号生效时间"
      ></el-table-column>
      <el-table-column
        prop="expire_time"
        label="账号失效时间"
      ></el-table-column>
      <el-table-column prop="tenant_nick" label="租户（ascm）">
        <template slot-scope="scope">{{
          scope.row.tenant_nic ? scope.row.tenant_nic : "暂无"
        }}</template>
      </el-table-column>
      <el-table-column prop="bastion_nick" label="堡垒机">
        <template slot-scope="scope">{{
          scope.row.bastion_nick ? scope.row.bastion_nick : "暂无"
        }}</template>
      </el-table-column>
      <el-table-column prop="plantform_type" label="云平台类型">
        <template slot-scope="scope">{{
          scope.row.plantform_type ? scope.row.plantform_type : "暂无"
        }}</template>
      </el-table-column>
      <el-table-column label="角色">
        <template slot-scope="scope">
          <el-dropdown trigger="click">
            <span class="el-dropdown-link">
              {{ scope.row.role_name }}
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown" :placement="'top'">
              <el-dropdown-item v-for="(item, index) in roleList" :key="index">
                <el-popconfirm
                  icon="el-icon-info"
                  iconColor="red"
                  title="确定切换该角色吗？"
                  @click.stop
                  @confirm="changeRole(item, scope.row)"
                >
                  <span slot="reference">{{ item.roleName }}</span>
                </el-popconfirm>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <base-pagination
      slot="footer"
      @changePage="changePage"
      @changeSize="changeSize"
      :total="total"
    ></base-pagination>
    <employee
      v-if="dialogStatus"
      :dialogStatus="dialogStatus"
      :roleList="roleList"
      :options="options"
      :currentGroup="currentGroup"
      @closeDialog="closeDialog"
      @resetList="resetList"
    ></employee>
    <lead-dialog
      v-if="dialogLeadStatus"
      :dialogLeadStatus="dialogLeadStatus"
      @closeDialog="closeDialog"
      @resetList="resetList"
    ></lead-dialog>
  </main-layout>
</template>

<script>
import basePagination from "@/components/basePagination/basePagination";
import mainLayout from "@/components/mainLayout/mainLayout";
import employee from "./employee";
import api from "@/api/group";
import LeadDialog from "./leadDialog.vue";
import { downloadFile } from "@/api/public";
import { mapGetters } from 'vuex'

export default {
  name: "personnel",
  props: ["currentGroup"],
  components: {
    basePagination,
    mainLayout,
    employee,
    LeadDialog,
  },
  data() {
    return {
      total: 0,
      options: [],
      selectData: [],
      roleList: [
        {
          id: 1, //组织id
          roleCode: null, //角色编码
          roleName: "普通", //角色名称
          createTime: 1706235311000, //创建时间
        },
        {
          id: 2, //组织id
          roleCode: null, //角色编码
          roleName: "研发", //角色名称
          createTime: 1706235320000, //创建时间
        },
      ], // 所有角色列表
      value: "",
      tableData: [
        {
          create_user_id: 1, //创建用户的id
          create_time: 1706146521000, //创建时间
          group_name: "测试1", //群组名称
          user_name: "张三", //用户名称
          expire_time: 1706630400000, //失效时间
          user_nick_name: "用户1", //用户昵称
          role_name: "普通", //角色名称
          update_time: 1706147516000, //更新时间
          update_user_id: 1, //更新者
          user_id: 1, //用户ID
          role_id: 1, //角色Id
          id: 1, //组织id
          isdelete: 0, //是否是删除
          status: true, //群组状态
          effect_time: 1706630400000, //生效时间
        },
      ],
      dialogStatus: false,
      pageNum: "1",
      dialogLeadStatus: false,
      uploadUrl: "",
      filePactList: [],
      myHeaders: null,
      // userId: 0, //当前登录进来的用户id
      parmas: {
        id: null, //用户账户id
        roleId: null, //用户角色id（通过角色接口获取）
        roleName: null, //角色名称
      },
    };
  },
  computed: {
    ...mapGetters(['userId']),
  },
  mounted() {
    this.queryUserGroups();
    this.uploadUrl =
      process.env.VUE_APP_BASE_API +
      `/excel/import?groupId=${this.currentGroup.id}`;
  },

  methods: {
    //群组管理页面列表查询
    async queryUserGroups() {
      const { msg, code, data } = await api.queryUserGroups(this.pageNum);
      if (code === 200) {
        this.options = data.list;
        this.value = this.currentGroup.id; // 群组回显示
        this.getUserList(this.value, this.pageNum);
        this.getRoles();
      } else {
        this.options = [];
        this.$message.error(msg);
      }
    },

    // 获取所有角色列表
    async getRoles() {
      const { msg, code, data } = await api.findAllRole(this.pageNum);
      if (code === 200) {
        this.roleList = data.list;
      } else {
        this.roleList = [];
        this.$message.error(msg);
      }
    },

    // 选择群组
    handleChange(val) {
      const id = this.options.find((item) => item.id === val);
      this.getUserList(id);
    },

    // 获取人员列表
    async getUserList(groupId, pageNum) {
      const { code, data } = await api.queryUserInfo(groupId, pageNum);
      if (code === 200) {
        this.tableData = data.list;
        this.total = data.total;
      } else {
        this.tableData = [];
      }
    },
    handleClick() {
      this.dialogStatus = true;
    },
    closeDialog() {
      this.dialogStatus = false;
      this.dialogLeadStatus = false;
    },
    resetList() {
      this.getUserList(this.value, this.pageNum);
    },
    changePage(page) {
      this.pageNum = page;
      this.getUserList(this.value, this.pageNum);
    },
    changeSize(size) {
      this.getUserList(this.value, this.pageNum);
    },
    handleSelectionChange(val) {
      this.selectData = val;
    },

    // 环境释放
    handleRelease() {
      this.$open("提示", "确认对选中用户进行环境释放吗？", async () => {
        if (this.selectData.length <= 0) {
          this.$message.error("请选择要释放的用户!");
        } else {
          const tenants = this.selectData.map((item) => item.id).join(",");
          const { msg, code } = await api.releasetenant({
            tenants,
            groupId: this.value,
          });
          if (code === 200) {
            this.$message.success(msg);
            this.getUserList(this.value, this.pageNum);
          } else {
            this.$message.error(msg);
          }
        }
      });
    },

    // 删除用户
    async handleDelete() {
      if (this.selectData.length <= 0) {
        this.$message.error("请选择需要删除的用户!");
      } else {
        const userId = this.selectData.map((item) => item.user_id).join(",");
        const { msg, code } = await api.deleteUser({
          userId,
          groupId: this.value,
        });
        if (code === 200) {
          this.$message.success(msg);
          this.getUserList(this.value, this.pageNum);
        } else {
          this.$message.error(msg);
        }
      }
    },

    handleBack() {
      this.$emit("changeFlag");
      this.$emit("resetList");
    },
    //导入弹窗
    toLead() {
      this.dialogLeadStatus = true;
    },
    //选择角色
    clickChange(val) {},
    // 确定修改角色
    changeRole(val, item) {
      this.parmas.id = item.user_id;
      this.parmas.roleId = val.id;
      this.parmas.roleName = val.roleName;
      this.updateUserRole(this.parmas);
    },
    //修改角色信息
    async updateUserRole(parmas) {
      const { msg, code, data } = await api.updateUserRole(this.userId, parmas);
      if (code == 200) {
        this.$message.success(msg);
        this.getUserList(this.value, this.pageNum);
      }
    },
    //导出
    userExport() {
      const url = process.env.VUE_APP_BASE_API + `/excel/export`;
      // downloadFile(url)
      window.location.href = url;
    },
    beforeRemove() {},
    handlePactRemove() {},
    handlePactSuccess(response, file, fileList) {
      if (response.code == 200) {
        this.getUserList(this.value, this.pageNum);
      }
    },
    beforeAvatarUpload() {},
    handleExceed() {},
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";

.personnel-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin-top: 70px;
}
.dispose {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .el-select {
    width: 100%;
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
