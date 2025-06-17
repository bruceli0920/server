<template>
  <div v-loading="mainLoading" class="operation-home">
    <div class="operation-home-header">
      <div class="search">
        <ex-form
          ref="systemForm"
          :fields="searchFields"
          :model="searchData"
          label-suffix="："
          label-width="100px"
        />
      </div>
    </div>
    <div class="operation-home-main">
      <div class="label">科目推荐：</div>
      <div class="list">
        <div v-for="item in tableData" :key="item.id" class="list-item">
          <div class="list-item-title">
            <div class="title-text">{{ item.name }}</div>
          </div>
          <div class="list-item-main">
            {{ item.introdution }}
          </div>
          <div class="list-item-footer">
            <div class="footer-text">演练次数：{{ item.count || '--' }}次</div>
            <el-button type="primary" plain size="mini" @click="handleViewRow(item)">查看</el-button>
          </div>
        </div>
      </div>
    </div>
    <div class="operation-home-footer">
      <el-pagination
        :current-page.sync="pageInfo.currentPage"
        :page-sizes="pageInfo.pageSizes"
        :page-size.sync="pageInfo.pageSize"
        :layout="pageInfo.layout"
        :total="pageInfo.total"
        :hide-on-single-page="false"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    <el-dialog v-if="dialogInfo.dialogVisible" :title="dialogInfo.title" :visible.sync="dialogInfo.dialogVisible" :width="dialogInfo.dialogWidth" :top="dialogInfo.dialogTop">
      <template v-if="dialogInfo.type === 'detail'">
        <div v-loading="dialogInfo.loading" class="form-info">
          <basic-info :data="viewDetail.basicData" :fields="viewDetail.basicFields" />
          <div class="table-title">使用记录</div>
          <ex-table
            :display-paping="false"
            :dispaly-row-number="true"
            :column-config="columnConfig"
            :table-fileds="viewDetail.tableFields"
            :data="viewDetail.tableData"
            :total="total"
            height="350px"
          />
        </div>
      </template>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogInfo.dialogVisible = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import api from '@/api/topic'
import BasicInfo from '@/views/task/task-config/components/basic-info.vue'
import _ from 'lodash'

export default {
  name: 'OperationHome',
  components: {
    BasicInfo
  },
  data() {
    return {
      mainLoading: false,
      tableData: [],
      pageInfo: {
        currentPage: 1,
        pageSizes: [10, 20, 30, 40],
        pageSize: 10,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0
      },
      dialogInfo: {
        dialogVisible: false,
        title: '新增实验',
        dialogType: 'add', // 可选 add delete update
        dialogWidth: '50%',
        data: null,
        dialogTop: '8vh',
        loading: false
      },
      viewDetail: {
        basicFields: [],
        basicData: {},
        tableFields: [
          { prop: 'trainingName', label: '活动名称', columnConfig: { minWidth: '240px' }},
          { prop: 'topicName', label: '课题名称', columnConfig: { minWidth: '240px' }},
          { prop: 'topicStatusName', label: '课题状态', columnConfig: { width: '120px' }},
          { prop: 'trainingUnitName', label: '所属单位', columnConfig: { width: '240px' }},
          { prop: 'createName', label: '创建人名称', columnConfig: { width: '140px' }},
          { prop: 'occupyStatusName', label: '占用状态', columnConfig: { width: '120px' }}
        ],
        tableData: []
      },
      total: 0,
      columnConfig: {
        minWidth: '200px'
      },
      currentType: '1',
      searchFields: [
        {
          prop: 'difficulty',
          label: '难易程度',
          minWidth: '180',
          type: 'radio-button',
          options: [
            { value: '', label: '全部' },
            { value: 1, label: '简单' },
            { value: 2, label: '一般' },
            { value: 3, label: '困难' }
          ],
          config: { size: 'mini' },
          eventConfig: { input: this.difficultyChange },
          span: 8
        },
        {
          prop: 'list',
          label: '云产品组件',
          type: 'checkbox',
          options: [],
          optionConfig: { value: 'id', label: 'name' },
          config: { size: 'mini' },
          eventConfig: { change: this.listChange },
          span: 16
        }
      ],
      searchData: {
        list: [],
        difficulty: ''
      }
    }
  },
  computed: {
    tableFileds() {
      if (this.currentType === '1') {
        return [
          { prop: 'name', label: '场景名称', columnConfig: {}},
          // { prop: 'tem', label: '涉及云组件', columnConfig: {} },
          { prop: 'typeName', label: '云平台', columnConfig: {}},
          { prop: 'categoryName', label: '实验类别', columnConfig: {}},
          { prop: 'duration', label: '建议用时', columnConfig: { width: '80px' }},
          { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
          { prop: 'onOrOff', label: '上架状态', columnConfig: { width: '90px' }, slotName: 'onOrOff' },
          { prop: 'createTime', label: '创建时间', columnConfig: { width: '240px' }},
          { prop: 'updateTime', label: '更新时间', columnConfig: { width: '240px' }},
          // { prop: 'resel', label: '上下架', columnConfig: {} },
          { prop: 'drillCount', label: '实操次数', columnConfig: { width: '80px' }},
          { prop: '', label: '操作', columnConfig: { fixed: 'right', width: '220px' }, slotName: 'buttonSlot' }
        ]
      }
      return [
        { prop: 'name', label: '场景名称', columnConfig: {}},
        { prop: 'productName', label: '场景产品', columnConfig: {}},
        { prop: 'typeName', label: '云平台', columnConfig: {}},
        { prop: 'categoryName', label: '实验类别', columnConfig: {}},
        { prop: 'influenceRangeName', label: '影响范围', columnConfig: { width: '80px' }},
        { prop: 'thirdCreator', label: '创建者', columnConfig: {}},
        { prop: 'createTime', label: '创建时间', columnConfig: { width: '240px' }},
        { prop: 'onOrOff', label: '上架状态', columnConfig: { width: '90px' }, slotName: 'onOrOff' },
        { prop: 'updateTime', label: '更新时间', columnConfig: { width: '240px' }},
        { prop: 'syncTime', label: '同步时间', columnConfig: { width: '240px' }},
        // { prop: 'resel', label: '上下架', columnConfig: {} },
        { prop: 'occupyStatusName', label: '占用状态', columnConfig: {}},
        { prop: 'drillCount', label: '演练次数', columnConfig: { width: '80px' }},
        { prop: '', label: '操作', columnConfig: { fixed: 'right', width: '220px' }, slotName: 'buttonSlot' }
      ]
    }
  },
  mounted() {
    this.initData()
  },
  methods: {
    getOptions() {
      // 获取标签列表
      api.sceneLabelList().then(res => {
        if (res.code === 200) {
          this.searchFields[1].options = (res.data || []).map(v => {
            return { id: v.id, name: v.label }
          })
          console.log(this.searchFields)
        }
      })
    },
    initData() {
      this.getOptions()
      this.getTableList()
    },
    getTableList() {
      this.mainLoading = true
      const params = {
        category: '',
        type: this.searchData?.platform || '',
        pageSize: this.pageInfo.pageSize || 10,
        pageNum: this.pageInfo.currentPage || 1,
        flag: '0',
        // flag: '2',
        ...this.searchData
      }
      api.scenepagelist(params).then(res => {
        this.tableData = res.data?.list || []
        this.pageInfo.total = res.data?.total || 0
      }).finally(() => {
        this.mainLoading = false
      })
    },
    handleSizeChange() {
      this.getTableList()
    },
    handleCurrentChange() {
      this.getTableList()
    },
    // 查看数据
    handleViewRow(row) {
      this.currentType = String(row.flagId || 1)
      this.dialogInfo.title = '实验详情'
      this.dialogInfo.type = 'detail'
      this.dialogInfo.data = _.cloneDeep(row)
      this.dialogInfo.dialogWidth = '70%'
      this.dialogInfo.dialogTop = '4vh'
      this.viewDetail.basicFields = _.cloneDeep(this.tableFileds).filter(v => v.prop)
      this.dialogInfo.dialogVisible = true
      this.dialogInfo.loading = true
      api.thirdscenedetails({ sceneId: row.id || '' }).then(res => {
        this.viewDetail.basicData = res.data || {}
        this.viewDetail.tableData = res.data?.historyVoList || []
      }).finally(() => {
        this.dialogInfo.loading = false
      })
    },
    listChange(value) {
      this.getTableList()
    },
    difficultyChange(value) {
      this.getTableList()
    }
  }
}
</script>

<style lang="scss" scoped>
.operation-home {
  padding: 16px 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  .operation-home-header {
    margin-bottom: 16px;
    .search {
      min-width: 1000px;
    }
  }
  .operation-home-main {
    flex: 1;
    overflow: hidden;
    display: flex;
    .list {
      flex: 1;
      height: 100%;
      overflow: auto;
      .list-item {
        display: inline-block;
        height: 340px;
        width: calc((100% - 32px) * 1/5 - 12px);
        min-width: 265px;
        border: 1px solid #dcdfe6;
        margin: 0 12px 12px 0;
        overflow: auto;
        .list-item-title {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 72px;
          font-weight: 500;
          border-bottom: 1px solid #dcdfe6;
          padding: 8px 0;
          .title-text {
            text-align: left;
            font-weight: 600;
            font-size: 16px;
            color: #706c6c;
            padding: 0 12px;
            /*将元素内部的子元素按照垂直方向排列*/
            display: -webkit-box;
            -webkit-box-orient: vertical;
            overflow: hidden;
            /*设置盒子高度*/
            // height: 100%;
            -webkit-line-clamp: 3; // 限制元素内部的文本行数。
            text-overflow: ellipsis; // 将超出元素高度的文本内容显示为省略号
          }
        }
        .list-item-main {
          height: calc(100% - 104px);
          padding: 16px;
          font-size: 12px;
          color: #6d6d6f;
          overflow: auto;
        }
        .list-item-footer {
          height: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 16px;
          .footer-text {
            color: #09B28E;
            font-size: 14px;
          }
          ::v-deep .el-button {
            height: 22px;
            padding: 0 12px;
          }
        }
      }
    }
  }
  .operation-home-footer {
    margin-top: 8px;
    text-align: center;
  }
  .label {
    font-weight: 500;
    margin-right: 10px;
  }
}
.form-info {
  .table-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 8px;
  }
}
::v-deep .el-dialog__body {
  padding: 8px 20px;
}
</style>
