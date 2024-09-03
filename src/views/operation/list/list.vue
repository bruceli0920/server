<template>
  <div style="height: 100%">
    <div class="list-panel" v-if="flag">
      <!-- <div class="title">福建省公司比武活动：</div> -->
      <div class="list-content" :class="{ center: list && list.length > 2 }">
        <div class="item-list" v-for="(item, index) in list" :key="index">
          <div class="title" :title="item.name">{{ item.name }}</div>
          <div class="content">{{ item.introduction }}</div>
          <el-button
            v-if="item.answerStatus === 3"
            tclass="button-append"
            type="primary"
            plain
            >下载实验报告</el-button
          >
          <el-button
            v-else
            tclass="button-append"
            type="primary"
            plain
            @click="goIn(item)"
            >个人实验操作</el-button
          >
        </div>
      </div>
      <base-pagination
        slot="footer"
        @changePage="changePage"
        @changeSize="changeSize"
        :total="total"
      ></base-pagination>
    </div>
    <consoleIndex
      v-else
      :itemDetail="itemDetail"
      @changeFlag="changeFlag"
    ></consoleIndex>
  </div>
</template>


<script>
import basePagination from "@/components/basePagination/basePagination";
import consoleIndex from "../list/consoleIndex.vue";
import api from "@/api/list";
import { mapGetters } from 'vuex'

export default {
  name: "list",
  components: {
    basePagination,
    consoleIndex,
  },
  data() {
    return {
      flag: true,
      value: "",
      list: [],
      params: {
        pageNum: 1,
        userId: 1,
      },
      total: 0, //总条数
      itemDetail: {},
      envOptions: [],
    };
  },

  computed: {
    ...mapGetters(['userId']),
  },

  created() {
    this.params.userId = this.userId
    this.pageTOpContent();
    this.queryAllByCode();
  },

  methods: {
    async queryAllByCode() {
      const { code, data } = await api.queryAllByCode("environment_type");
      if (code == 200) {
        this.envOptions = data;
      }
    },
    async pageTOpContent() {
      const { code, data } = await api.pageTOpContent(this.params);
      if (code == 200) {
        this.list = data.list;
        this.total = data.total;
      }
    },
    //每页展示的条数
    changePage(page) {
      this.formData.pagination.currentPage = page;
      this.pageTOpContent();
    },

    //修改页数
    changeSize(size) {
      this.params.pageNum = size;
      this.pageTOpContent();
    },
    goIn(item) {
      this.itemDetail = item;
      if (this.itemDetail.envId) {
        this.envOptions.forEach((ele) => {
          if ((ele.code = this.itemDetail.envId)) {
            this.itemDetail.operationType = ele.name;
          }
        });
        this.flag = !this.flag;
      }
    },
    changeFlag() {
      this.flag = !this.flag;
      this.pageTOpContent();
    },
  },
};
</script>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.list-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0 20px;
  background: #fff;
  padding: 20px;
  .title {
    line-height: 50px;
    margin-bottom: 10px;
    font-size: 24px;
    font-family: PingFangSC, PingFang SC;
    font-weight: 600;
    color: #333333;
  }
  .header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
  }
  .item {
    width: calc((100% - 200px) / 3);
  }
  .name {
    margin-bottom: 5px;
  }
  .el-select {
    width: 100%;
  }
  .el-button {
    margin-top: 22px;
  }
  .list-content {
    display: flex;
    // justify-content: space-between;
    flex-wrap: wrap;
    .item-list {
      width: calc((100% - 30px) / 3);
      background: #ffffff;
      border-radius: 4px;
      border: 1px solid #eeeeee;
      margin-bottom: 20px;
      margin-right: 10px;
      .title {
        height: 91px;
        line-height: 91px;
        padding-left: 20px;
        border-bottom: 1px solid #eeeeee;
        font-size: 24px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 600;
        color: #333333;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .content {
        height: 96px;
        overflow-y: scroll;
        line-height: 30px;
        text-align: left;
        margin: 20px 0px 50px 20px;
      }

      .el-button {
        margin: 0px 0px 20px 20px;
      }
    }
    .item-list:hover {
      cursor: pointer;
      .title {
        background: rgba(9, 178, 142, 0.9);
      }
    }
  }
  .center {
    justify-content: space-between;
  }
}
</style>
