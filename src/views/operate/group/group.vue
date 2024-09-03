<template>
  <main-layout v-if="flag">
    <list-main
      slot="main"
      :tableList="tableList"
      @changeFlag="changeFlag"
      @resetList="resetList"
    ></list-main>
    <base-pagination
      slot="footer"
      @changeSize="changeSize"
      @changePage="changePage"
      :total="total"
    ></base-pagination>
  </main-layout>
  <personnel
    v-else
    @changeFlag="changeFlag"
    @resetList="resetList"
    :currentGroup="currentGroup"
  ></personnel>
</template>

<script>
import basePagination from "@/components/basePagination/basePagination";
import mainLayout from "@/components/mainLayout/mainLayout";
import listMain from "./main";
import personnel from "../personnel";
import api from "@/api/group";
export default {
  name: "list",
  components: {
    basePagination,
    mainLayout,
    listMain,
    personnel,
  },
  data() {
    return {
      currentGroup: null, // 当前操作的群组
      flag: true,
      tableList: [
        {
          id: 1,
          groupName: "测试1",
          userCount: null, //人员数量
          scheduleId: null, //排期
          status: 0, //群组状态
          effectTime: "2024-01-31", //生效时间
          expireTime: "2024-01-31", //失效时间
          createUserId: 1, //创建人
          createTime: 1706146521000, //创建时间
          updateUserId: 1, //更新人员
          updateTime: 1706147516000, //更新时间
          isdelete: 0, //是否是删除（不展示）
        },
      ], //群组状态 1生效 0失效
      total: 0, //总条数
      formData: {
        pageNum: 1, //当前页
      },
    };
  },

  computed: {},

  created() {
    this.queryUserGroups();
  },

  methods: {
    //群组管理页面列表查询
    async queryUserGroups() {
      const { code, data } = await api.queryUserGroups(this.formData.pageNum);
      if (code == 200 && data.list.length > 0) {
        this.tableList = data.list;
        this.total = data.total;
      }
    },
    changeFlag(data) {
      this.currentGroup = data;
      this.flag = !this.flag;
      this.queryUserGroups();
    },
    changePage(page) {
      this.formData.pageNum = page;
      this.queryUserGroups();
    },
    //修改页数
    changeSize(size) {
      this.formData.pageNum = size;
      this.queryUserGroups();
    },

    resetList() {
      this.queryUserGroups();
    },
  },
};
</script>

<style scoped></style>
