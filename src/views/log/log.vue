<template>
  <main-layout>
    <log-header
      slot="header"
      @datePicker="datePicker"
      @logType="logType"
      @operateParam="operateParam"
      @resetList="resetList"
      @changeOperator="changeOperator"
      @exportLog="exportLog"
      :userInfo="userInfo"
      :exportList="exportList"
    ></log-header>
    <log-main
      :tableList="tableList"
      slot="main"
      @resetList="resetList"
    ></log-main>
    <base-pagination
      slot="footer"
      @changePage="changePage"
      @changeSize="changeSize"
      :total="total"
    ></base-pagination>
  </main-layout>
</template>


<script>
import basePagination from "@/components/basePagination/basePagination";
import mainLayout from "@/components/mainLayout/mainLayout";
import logHeader from "@/views/log/logHeader";
import logMain from "@/views/log/logMain";
import { httpLogList } from "@/api/log/log";
import { httpUserList } from "@/api/log/log";
import { httpExporLogList } from "@/api/log/log";
import { puclicDownloadExcel } from "@/api/public";
export default {
  name: "Check",
  data() {
    return {
      total: 0, //总条数
      tableList: [], //日志管理表格
      exportList: [],
      formData: {
        //请求体中数据
        endDate: "", //日志结束日期
        opType: "", //操作类型
        pagination: {
          currentPage: 1, //当前页
          pageSize: 10, //每页记录数
        },
        param: "", //操作关键词
        startDate: "", //日志开始日期
        userId: "", //用户id
      },
      userInfo: [], //存放用户管理列表的userId和userName
      clickBtn: false,
    };
  },
  components: {
    basePagination,
    mainLayout,
    logHeader,
    logMain,
  },
  computed: {},

  created() {
    this.getList();
    this.getUserList();
  },

  methods: {
    //每页展示的条数
    changePage(page) {
      this.formData.pagination.currentPage = page;
      this.getList();
    },

    //修改页数
    changeSize(size) {
      this.formData.pagination.pageSize = size;
      this.getList();
    },

    //日期选择器
    datePicker(val) {
      if (val == null) {
        this.formData.endDate = val;
        this.formData.startDate = val;
      } else {
        const [start, end] = val;
        this.formData.startDate = +start;
        this.formData.endDate = +end;
      }
      this.getList();
    },

    //操作人选择框
    operatorSelector(val) {
      const { userId, userName } = val;
      this.formData.userId = userId;
      this.formDate.userName = userName;
      this.getList();
    },

    //日志类型
    logType(val) {
      this.formData.opType = val;
      this.getList();
    },

    //操作关键词
    operateParam(param) {
      this.formData.param = param;
      this.getList();
    },

    // 选择操作人
    changeOperator(val) {
      this.formData.userId = val;
      this.getList();
    },

    //日志类型
    logType(val) {
      this.formData.opType = val;
      this.getList();
    },

    //操作关键词
    operateParam(param) {
      this.formData.param = param;
      this.getList();
    },

    // 选择操作人名
    changeOperator(val) {
      this.formData.userId = val;
      this.getList();
    },

    //导出按钮
    exportLog() {
      this.getExportList();
    },

    //获取日志接口
    async getList() {
      const {
        result: { list, total, userId },
      } = await httpLogList(this.formData);
      this.tableList = list;
      this.total = total;
      this.userId = userId;
    },

    //获取用户管理列表
    async getUserList() {
      const {
        result: { list },
      } = await httpUserList({ currentPage: 1, pageSize: 100000 });
      let arr = [];
      list.forEach((item, index) => {
        arr.push({ userId: item.userId, userName: item.userName });
      });
      this.userInfo = arr;
    },

    //获取导出日志列表,点击事件
    async getExportList() {
      let form = JSON.parse(JSON.stringify(this.formData));
      form.pagination.pageSize = 99999
      const res = await httpExporLogList(form);
      const { data, fileName } = res
      if(data.type === 'application/json') return this.$message.error('文件导出异常，请联系管理员')
      puclicDownloadExcel(data, fileName)
    },
    //再次渲染表格
    resetList() {
      this.getList();
    },
  },
};
</script>

<style scoped>
.main-box {
  min-width: 1382px;
}
</style>
