<template>
  <div class="people-management">
    <div class="search-form">
      <ex-form
        ref="systemForm"
        class="form-content"
        :fields="searchFields"
        form-type="search"
        :model="searchData"
        label-suffix="："
        label-width="100px"
        @on-search="getTableList"
        @on-reset="getTableList"
      />
      <el-button
        size="mini"
        type="primary"
        @click="handleAdd"
      >新增人员</el-button>
      <el-button
        size="mini"
        type="primary"
        :disabled="buttonVisible"
        @click="handleUpdateStatus"
      >禁用</el-button>
      <el-button
        size="mini"
        type="primary"
        :disabled="buttonVisibleR"
        @click="handleUpdateStatus"
      >恢复</el-button>
    </div>
    <div class="table-info">
      <el-table
        ref="multipleTable"
        :data="tableData"
        height="calc(100% - 40px)"
        border
        :header-cell-class-name="hasBothStatuses ? setClassName : ''"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="55"
          :selectable="selectableFunc"
        />
        <el-table-column
          type="index"
          label="序号"
          width="120"
        />
        <el-table-column prop="userName" label="人员姓名" />
        <el-table-column prop="userOrgName" label="所在单位" />
        <el-table-column prop="roleName" label="人员角色">
          <template slot-scope="scope">
            {{ scope.row.roleName.join(",") }}</template>
        </el-table-column>
        <el-table-column prop="account" label="账号" />
        <el-table-column prop="status" label="人员状态">
          <template
            slot-scope="scope"
          ><span :class="[scope.row.status == 0 ? '' : 'color']">
            {{ scope.row.status == 0 ? "正常" : "禁用" }}</span></template>
        </el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="mini"
              @click="handleUpdate(scope.row)"
            >编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
      <base-pagination
        slot="footer"
        :total="total"
        @changePage="changePage"
        @changeSize="changeSize"
      />
    </div>
    <!-- 新建或修改弹窗 -->
    <AddPeopleDialog
      v-if="dialogVisible"
      :dialog-visible="dialogVisible"
      :title-data="titleData"
      :detail-info="detailInfo"
      @closeDialog="closeDialog"
    />
  </div>
</template>

<script>
import basePagination from '@/components/basePagination/basePagination'
import AddPeopleDialog from './addPeopleDialog.vue'
import { Message } from 'element-ui'
import api from '@/api/peopleManage'
import { mapGetters } from 'vuex'

const listingStatusOptions = []
export default {
  name: 'PeopleManagement',
  components: {
    basePagination,
    AddPeopleDialog
  },
  data() {
    return {
      searchFields: [
        {
          span: 6,
          prop: 'unitId',
          label: '所在单位',
          minWidth: '220',
          type: 'select',
          options: listingStatusOptions,
          config: { filterable: true }
        },
        {
          span: 6,
          prop: 'nameOrPhone',
          label: '',
          minWidth: '180',
          type: 'input',
          placeholder: '请输入姓名或账号'
        }
      ],
      searchData: {
        unitId: '',
        nameOrPhone: ''
      },
      tableData: [],
      total: 0,
      dialogVisible: false,
      standardStatus: null,
      buttonVisible: false,
      buttonVisibleR: false,
      selectData: null,
      titleData: null,
      detailInfo: null,
      pageInfo: {
        pageSize: 20,
        currentPage: 1
      }
    }
  },
  mounted() {
    this.initData()
    if (this.nowRoleId == 14) {
      this.searchFields = [
        {
          span: 5,
          prop: 'nameOrPhone',
          label: '',
          minWidth: '180',
          type: 'input',
          placeholder: '请输入姓名或账号',
          labelWidth: '0'
        }
      ]
    } else {
      this.getSelectUsersUnit()
    }
  },
  computed: {
    hasBothStatuses() {
      return (
        this.tableData.some((item) => item.status === 0) &&
        this.tableData.some((item) => item.status === 9)
      )
    },
    ...mapGetters(['nowRoleId', 'userOrgId'])
  },
  methods: {
    initData() {
      this.getTableList()
    },
    // 查询所有单位
    async getSelectUsersUnit() {
      const userOrgId = this.nowRoleId == 13 ? null : this.userOrgId
      const params = {
        roleId: this.nowRoleId || '', // 角色id
        unitId: userOrgId // 公司code（平台管理员：unitId为空，查询所有 ；实训管理员：unitId必传）
      }
      const { code, msg, data } = await api.selectUsersUnit(params)
      if (code == 200) {
        this.$nextTick(() => {
          this.searchFields[0].options = data?.map((v) => {
            return { value: v.unitCode, label: v.unitName }
          })
        })
      }
    },
    async getTableList() {
      const userOrgId = this.nowRoleId == 13 ? null : this.userOrgId
      const { currentPage, pageSize } = this.pageInfo
      const params = {
        roleId: this.nowRoleId || '', // 角色id
        unitId: this.searchData.unitId || userOrgId, // 公司code
        nameOrPhone: this.searchData.nameOrPhone,
        pageNum: currentPage,
        pageSize: pageSize
      }
      const { code, msg, data } = await api.selectUsersByRole(params)
      if (code == 200) {
        this.tableData = data.list
        this.total = data.total
        this.stateButton()
      }
    },
    setClassName() {
      return 'all-disabled'
    },
    // 根据行的状态设置按钮
    stateButton() {
      if (this.tableData && this.tableData.length > 0) {
        const recoverList = this.tableData?.filter((item) => {
          return item.status === 0
        }) // 正常更新禁用
        const disabledList = this.tableData?.filter((item) => {
          return item.status === 9
        }) // 禁用更新正常
        this.$nextTick(() => {
          if (recoverList && recoverList.length == this.tableData.length) {
            this.buttonVisible = false
            this.buttonVisibleR = true
          } else if (
            disabledList &&
            disabledList.length == this.tableData.length
          ) {
            this.buttonVisible = true
            this.buttonVisibleR = false
          } else {
            this.buttonVisible = false
            this.buttonVisibleR = false
          }
        })
      }
    },
    selectableFunc(row) {
      if (!this.standardStatus) {
        return 1
      } else {
        if (row.statusName == this.standardStatus) {
          return 1
        }
        return 0
      }
    },
    async handleUpdateStatus() {
      if (!this.selectData || this.selectData.length < 1) {
        Message.warning('请先勾选人员！')
      } else {
        const userIdList = this.selectData.map((v) => v.id)
        const params = {
          userId: userIdList.join(','),
          status: this.selectData[0].status == 0 ? 9 : 0
        }
        const { code, msg, data } = await api.updateUsersStatus(params)
        if (code == 200) {
          Message.success(msg)
          this.getTableList()
        } else {
          Message.warning(msg)
        }
      }
    },
    handleAdd() {
      this.titleData = 0
      this.dialogVisible = !this.dialogVisible
    },
    handleUpdate(row) {
      this.detailInfo = row
      this.titleData = 1
      this.dialogVisible = !this.dialogVisible
    },
    changePage(page) {
      this.pageInfo.currentPage = page
      this.getTableList()
    },
    changeSize(size) {
      this.pageInfo.pageSize = size
      this.getTableList()
    },
    handleSelectionChange(val) {
      this.selectData = val
      if (this.selectData.length > 0 && this.selectData[0].statusName) {
        this.standardStatus = val[0].statusName
      } else {
        this.standardStatus = ''
      }
      if (this.standardStatus && this.standardStatus == '正常') {
        this.buttonVisible = false
        this.buttonVisibleR = true
      } else if (this.standardStatus && this.standardStatus == '禁用') {
        this.buttonVisibleR = false
        this.buttonVisible = true
      } else {
        this.stateButton()
      }
    },
    closeDialog() {
      this.dialogVisible = !this.dialogVisible
      this.getTableList()
    }
  }
}
</script>
<style lang="scss" scoped>
.people-management {
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
  .search-form {
    display: flex;
    justify-content: space-between;
    .form-content {
      flex: 1;
    }
    ::v-deep .el-form-item {
      margin-bottom: 8px;
    }
  }
  .table-info {
    flex: 1;
    overflow: hidden;
    .button-group {
      .el-table .el-button {
        padding: 0 16px !important;
      }
    }
  }
  .color {
    color: red;
  }
  ::v-deep .all-disabled .el-checkbox__input .el-checkbox__inner {
    background-color: #edf2fc;
    border-color: #dcdfe6;
    cursor: not-allowed;
  }
 ::v-deep.el-form-item__content {
    // margin-left: 16px !important;
  }
  ::v-deep .el-table .el-table__cell {
    padding: 0;
  }
  ::v-deep .el-table__body tr {
    height: 36px;
  }
  ::v-deep .el-table__body td {
    height: 36px;
  }
  ::v-deep .el-table--border .el-table__cell {
      border-bottom: 1px solid #EBEEF5;
  }
  ::v-deep .el-table th.el-table__cell.is-leaf {
      border-right: 1px solid #EBEEF5;
  }
}
</style>

