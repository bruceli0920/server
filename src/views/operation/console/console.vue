<template>
  <div style="height: 100%">
    <main-layout
      v-if="
        !dialogScore &&
        !dialogAppraisal &&
        !dialogScreen &&
        !dialogCompetition &&
        !dialogOpertion
      "
    >
      <header style="margin: 20px 0">
        <div class="dispose">
          <div>
            <el-button type="primary" @click="goCompetition" v-permission="'222'"
              >实验比武</el-button
            >
          </div>
        </div>
      </header>
      <el-table ref="multipleTable" :data="tableData">
        <el-table-column label="标题" width="120" show-overflow-tooltip>
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="opeContentName"
          label="实验场景"
          width="300"
        ></el-table-column>
        <el-table-column
          prop="beginTime"
          label="开始时间"
          width="150"
        ></el-table-column>
        <el-table-column
          prop="endTime"
          label="结束时间"
          width="150"
        ></el-table-column>
        <el-table-column prop="bastion_nick" label="实验状态" width="100">
          <template slot-scope="scope">
            <div
              :class="[
                { color1: scope.row.status == 3 },
                { color2: scope.row.status == 2 },
              ]"
            >
              <span class="circle"></span>
              <span v-if="scope.row.status == 1">
                {{ scope.row.status == 1 ? "未开始" : "" }}
              </span>
              <span v-else-if="scope.row.status == 2">
                {{ scope.row.status == 2 ? "进行中" : "" }}
              </span>
              <span v-else>{{ scope.row.status == 2 ? "已结束" : "" }}</span>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="plantform_type" label="操作" width="800">
          <template slot-scope="scope">
            <div class="tableClass">
              <el-button type="text" size="small" v-if="scope.row.status == 1"
                >开始比武</el-button
              >
              <el-button type="text" size="small" v-if="scope.row.status == 3"
                >结束比武</el-button
              >
              <el-button type="text" size="small">发布分数</el-button>
              <el-button type="text" size="small" @click="goScore"
                >评分排名</el-button
              >
              <el-button type="text" size="small" @click="goAppraisal"
                >评分台</el-button
              >
              <el-button type="text" size="small">评分记录</el-button>
              <el-button type="text" size="small" @click="goOperating"
                >实操台</el-button
              >
              <el-button type="text" size="small">实验记录</el-button>
              <el-button type="text" size="small" @click="goScreen"
                >观测大屏</el-button
              >
              <el-button
                type="text"
                size="small"
                @click="goCompetition(scope.row)"
                >设置</el-button
              >
              <el-button
                type="text"
                size="small"
                @click="handleDelete(scope.row.id)"
                >删除</el-button
              >
            </div>
          </template>
        </el-table-column>
      </el-table>
      <base-pagination
        slot="footer"
        @changePage="changePage"
        @changeSize="changeSize"
        :total="total"
      ></base-pagination>
    </main-layout>
    <score-ranking v-if="dialogScore" @changeFlag="changeFlag"></score-ranking>
    <judges-appraisal
      v-if="dialogAppraisal"
      @changeAppraisal="changeAppraisal"
    ></judges-appraisal>
    <viewing-screen
      v-if="dialogScreen"
      @changeScreen="changeScreen"
    ></viewing-screen>
    <experimental-competition
      v-if="dialogCompetition"
      :detail="detail"
      @changeDialogVisible="changeDialogVisible"
    ></experimental-competition>
    <console-opertion
      v-if="dialogOpertion"
      @changeOpertion="changeOpertion"
    ></console-opertion>
  </div>
</template>

<script>
import basePagination from "@/components/basePagination/basePagination";
import mainLayout from "@/components/mainLayout/mainLayout";
import api from "@/api/console";
import ScoreRanking from "./scoreRanking.vue";
import JudgesAppraisal from "./judgesAppraisal.vue";
import ViewingScreen from "./viewingScreen.vue";
import experimentalCompetition from "./experimentalCompetition.vue";
import ConsoleOpertion from "./consoleOpertion.vue";

export default {
  name: "console",
  components: {
    basePagination,
    mainLayout,
    ScoreRanking,
    JudgesAppraisal,
    ViewingScreen,
    experimentalCompetition,
    ConsoleOpertion,
  },
  data() {
    return {
      total: 0,
      options: [],
      selectData: [],
      nameList: [],
      opeContentOptions: [],
      value: "",
      isListed: 1, //1已上线 0 下线
      tableData: [
        // {
        //   create_user_id: 1, //创建用户的id
        //   create_time: 1706146521000, //创建时间
        //   group_name: "测试1", //群组名称
        //   user_name: "张三", //用户名称
        //   expire_time: 1706630400000, //失效时间
        //   user_nick_name: "远程访问ECS实例并部署应用/建立RDS", //用户昵称
        //   role_name: "普通", //角色名称
        //   update_time: 1706147516000, //更新时间
        //   update_user_id: 1, //更新者
        //   user_id: 1, //用户ID
        //   role_id: 1, //角色Id
        //   id: 1, //组织id
        //   isdelete: 0, //是否是删除
        //   status: true, //群组状态
        //   effect_time: 1706630400000, //生效时间
        //   bastion_nick: 0,
        // },
        // {
        //   create_user_id: 1, //创建用户的id
        //   create_time: 1706146521000, //创建时间
        //   group_name: "测试1", //群组名称
        //   user_name: "张三", //用户名称
        //   expire_time: 1706630400000, //失效时间
        //   user_nick_name: "远程访问ECS实例并部署应用/建立RDS", //用户昵称
        //   role_name: "普通", //角色名称
        //   update_time: 1706147516000, //更新时间
        //   update_user_id: 1, //更新者
        //   user_id: 1, //用户ID
        //   role_id: 1, //角色Id
        //   id: 1, //组织id
        //   isdelete: 0, //是否是删除
        //   status: true, //群组状态
        //   effect_time: 1706630400000, //生效时间
        //   bastion_nick: 2,
        // },
        // {
        //   create_user_id: 1, //创建用户的id
        //   create_time: 1706146521000, //创建时间
        //   group_name: "测试1", //群组名称
        //   user_name: "张三", //用户名称
        //   expire_time: 1706630400000, //失效时间
        //   user_nick_name: "远程访问ECS实例并部署应用/建立RDS", //用户昵称
        //   role_name: "普通", //角色名称
        //   update_time: 1706147516000, //更新时间
        //   update_user_id: 1, //更新者
        //   user_id: 1, //用户ID
        //   role_id: 1, //角色Id
        //   id: 1, //组织id
        //   isdelete: 0, //是否是删除
        //   status: true, //群组状态
        //   effect_time: 1706630400000, //生效时间
        //   bastion_nick: 1,
        // },
      ],
      detail: {},
      dialogScore: false,
      dialogAppraisal: false,
      dialogScreen: false,
      dialogCompetition: false,
      dialogOpertion: false,
      pageNum: "1",
      parmas: {
        id: null, //用户id
        roleId: null, //用户角色id（通过角色接口获取）
        roleName: null, //角色名称
      },
    };
  },
  created() {
    if (this.$route.query.flag) {
      this.dialogCompetition = true;
    }
  },
  mounted() {
    this.findAllListTOpeContent();
    this.pageTOpeActivity();
  },

  methods: {
    async findAllListTOpeContent() {
      const { code, data } = await api.findAllListTOpeContent({
        isListed: this.isListed,
      });
      if (code == 200) {
        this.opeContentOptions = data;
      }
    },
    async pageTOpeActivity() {
      const { code, data } = await api.pageTOpeActivity(this.pageNum);
      if (code == 200) {
        if (data.list && data.list.length > 0) {
          this.$nextTick(() => {
            data.list.forEach((ele) => {
              const newAarry = [];
              ele.opeScenesList.forEach((item) => {
                this.opeContentOptions.forEach((el) => {
                  if (item.opeContentId == el.id) {
                    ele.opeContentName = el.name;
                    newAarry.push(ele.opeContentName);
                  }
                });
              });
              ele.opeContentName = newAarry.join("/");
            });
            this.tableData = data.list;
            this.total = data.total;
          });
        }
      }
    },
    changePage(page) {
      this.pageNum = page;
      this.pageTOpeActivity();
    },
    changeSize(size) {
      this.pageTOpeActivity();
    },
    goScore() {
      this.dialogScore = !this.dialogScore;
    },
    goAppraisal() {
      this.dialogAppraisal = !this.dialogAppraisal;
    },
    goScreen() {
      this.dialogScreen = !this.dialogScreen;
    },
    goCompetition(val) {
      this.detail = val;
      this.dialogCompetition = !this.dialogCompetition;
    },

    changeFlag(data) {
      this.dialogScore = !this.dialogScore;
    },
    changeAppraisal() {
      this.dialogAppraisal = !this.dialogAppraisal;
    },
    changeScreen() {
      this.dialogScreen = !this.dialogScreen;
    },
    changeDialogVisible() {
      this.dialogCompetition = !this.dialogCompetition;
      this.pageTOpeActivity();
    },
    goOperating() {
      this.dialogOpertion = !this.dialogOpertion;
    },
    changeOpertion() {
      this.dialogOpertion = !this.dialogOpertion;
    },
    handleDelete(id) {
      this.$open("删除确认", "是否确认删除当前试题", async () => {
        const { msg, code } = await api.deleteTOpeActivity(id);
        if (code == 200) {
          this.$message.success(msg);
          this.pageTOpeActivity();
        } else {
          this.$message.error(msg);
        }
      });
    },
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
.color1 {
  color: #aaaaaa;
  .circle {
    background: #d8d8d8;
  }
}
.color2 {
  color: #333333;
  .circle {
    background: rgba(9, 178, 142, 0.9);
  }
}
.circle {
  display: inline-block;
  width: 9px;
  height: 9px;
  line-height: 12px;
  border-radius: 12px;
  background: #fe7f5b;
  margin-right: 6px;
}
</style>
