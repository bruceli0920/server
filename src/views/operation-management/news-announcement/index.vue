<template>
  <div class="news-announcement">
    <div class="search-form">
      <ex-form
        ref="systemForm"
        :fields="searchFields"
        form-type="search"
        :model="searchData"
        label-suffix="："
        label-width="100px"
      />
    </div>
    <div class="table-info">
      <ex-table
        row-type="radio"
        :dispaly-row-number="true"
        :column-config="columnConfig"
        :table-fileds="tableFileds"
        :data="tableData"
        :total="100"
        :page-config="pageConfig"
        :page-info.sync="pageInfo"
        height="calc(100% - 40px)"
        radio-row-key="assetName"
        :current-radio-key.sync="selectvalue"
        @page-change="handlePageChange"
        @on-radio="handleSelectRow"
        @row-click="handleRowClick"
      />
    </div>
  </div>
</template>

<script>
const listingStatusOptions = [
  { value: '', label: '全部' },
  { value: '0', label: '已下架' },
  { value: '1', label: '已上架' }
]
export default {
  name: '',
  data() {
    return {
      searchFields: [
        { span: 5, prop: 'status', label: '上架状态', minWidth: '220', type: 'select', options: listingStatusOptions, config: { filterable: true }},
        { span: 5, prop: 'keyWords', label: '关键字', minWidth: '180', type: 'input' }
      ],
      searchData: {
        status: '',
        keyWords: ''
      },
      tableFileds: [
        { prop: 'assetName', label: '表名', type: 'input', columnConfig: {}},
        { prop: 'assetNameEn', label: '表英文名', type: 'input', columnConfig: {}},
        { prop: 'assetCode', label: '资产编码', type: 'input', columnConfig: {}},
        { prop: 'manageDepartment', label: '业务管理部门', type: 'input', columnConfig: {}},
        { prop: 'publishDate', label: '发布日期', type: 'input', columnConfig: {}}
      ],
      columnConfig: {
        minWidth: '180'
      },
      tableData: [],
      pageConfig: {
        pageSizes: [10, 20, 30, 40, 50]
      },
      pageInfo: {
        pageSize: 30,
        currentPage: 1
      },
      selectvalue: '表名2'
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    initData() {
      this.getTableList()
    },
    getTableList() {
      const { currentPage, pageSize } = this.pageInfo
      this.tableData = Array.from({ length: pageSize }, (_, index) => {
        return {
          assetName: `表名${(pageSize * (currentPage - 1)) + index + 1}`,
          assetNameEn: `表英文名${(pageSize * (currentPage - 1)) + index + 1}`,
          assetCode: `资产编码${(pageSize * (currentPage - 1)) + index + 1}`,
          manageDepartment: `业务管理部门${(pageSize * (currentPage - 1)) + index + 1}`,
          publishDate: `发布日期${(pageSize * (currentPage - 1)) + index + 1}`
        }
      })
    },
    handlePageChange() {
      this.getTableList()
    },
    handleSelectRow({ row }) {
    },
    handleRowClick(row, column, event) {
      this.selectvalue = row.assetName
    }
  }
}
</script>
<style lang="scss" scoped>
.news-announcement {
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    .table-info {
      flex: 1;
    }
}
</style>
