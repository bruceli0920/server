<template>
  <div class="setting-config">
    <div class="tags">
      <el-tabs :tab-position="tabPosition" @tab-click="handleTab" v-model="activeName">
        <el-tab-pane
          :label="item.name"
          :name="String(index)"
          v-for="(item,index) in tabList"
          :key="index"
        ></el-tab-pane>
      </el-tabs>
      <el-button size="mini" type="primary" class="button" @click="handleAdd">新增平台信息</el-button>
    </div>
    <div class="right">
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="150px"
        class="demo-ruleForm"
      >
        <div class="title">基本信息</div>
        <el-form-item label="环境名称" prop="name">
          <el-input v-model="ruleForm.name" placeholder="请输入环境名称"></el-input>
        </el-form-item>
        <el-form-item label="云平台" prop="type" class="select">
          <el-select
            v-model="ruleForm.type"
            placeholder="请选择"
            @change="handleChange(ruleForm.type)"
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <div class="title">运维侧信息</div>
        <el-form-item label="运维侧登录地址" prop="opsAddr">
          <el-input v-model="ruleForm.opsAddr" placeholder="请输入平台侧登录地址"></el-input>
        </el-form-item>
        <div class="title">运营侧信息</div>
        <el-form-item label="运营侧登录地址" prop="opeationAddr">
          <el-input v-model="ruleForm.opeationAddr" placeholder="请输入租户侧登录地址"></el-input>
        </el-form-item>
        <el-form-item label="运营侧接口调用地址" prop="opeationApiUrl">
          <el-input v-model="ruleForm.opeationApiUrl" placeholder="请输入平台接口调用地址"></el-input>
        </el-form-item>
        <el-form-item label="AccessKey" prop="opeationAk">
          <el-input v-model="ruleForm.opeationAk" placeholder="请输入AccessKey"></el-input>
        </el-form-item>
        <el-form-item label="AccessKeySecret" prop="opeationSk">
          <el-input v-model="ruleForm.opeationSk" placeholder="请输入AccessKeySecret"></el-input>
        </el-form-item>
        <el-form-item label="regionId" prop="regionId">
          <el-input v-model="ruleForm.regionId" placeholder="请输入regionId"></el-input>
        </el-form-item>
        <el-form-item label="zoneId" prop="azoneId">
          <el-input v-model="ruleForm.azoneId" placeholder="请输入zoneId"></el-input>
        </el-form-item>
        <div class="title">堡垒机信息</div>
        <el-form-item label="堡垒机登录地址" prop="bastionAddr">
          <el-input v-model="ruleForm.bastionAddr" placeholder="请输入堡垒机登录地址"></el-input>
        </el-form-item>
        <el-form-item label="bastionUrl" prop="bastionUrl">
          <el-input v-model="ruleForm.bastionUrl" placeholder="请输入bastionUrl"></el-input>
        </el-form-item>
        <el-form-item label="bastionAk" prop="bastionAk">
          <el-input v-model="ruleForm.bastionAk" placeholder="请输入bastionAk"></el-input>
        </el-form-item>
        <el-form-item label="bastionSk" prop="bastionSk">
          <el-input v-model="ruleForm.bastionSk" placeholder="请输入bastionSk"></el-input>
        </el-form-item>
        <el-form-item label="bastionInstanceId" prop="bastionInstanceId">
          <el-input v-model="ruleForm.bastionInstanceId" placeholder="请输入bastionInstanceId"></el-input>
        </el-form-item>
        <el-form-item class="footer">
          <el-button type="primary" @click="submitForm('ruleForm')">确 定</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import api from '@/api/setting'
export default {
  name: 'settingconfig',

  data() {
    return {
      tabPosition: 'left',
      activeName: 0,
      options: [
        {
          value: 1,
          label: '国网云(阿里)',
        },
        {
          value: 2,
          label: '国网云(华为)',
        },
      ],
      value: '',
      tabList: [],
      ruleForm: {
        azoneId: 'bjdc-1-region',
        bastionAddr: 'http',
        bastionAk: 'aaaa',
        bastionInstanceId: '11111',
        bastionName: 'ceshi',
        bastionSk: 'ssss',
        bastionUrl: 'http',
        currentStatus: '1',
        name: '测试2',
        opeationAddr: 'http',
        opeationAk: 'ssss',
        opeationApiUrl: 'http',
        opeationSk: 'aaaa',
        opsAddr: 'aa',
        regionId: 'bjdc-1',
        type: 1, //1阿里 2华为
      },
      rules: {
        name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
        type: [
          { required: true, message: '请选择云平台类型', trigger: 'blur' },
        ],
        opsAddr: [
          { required: true, message: '请输入运维侧登录地址', trigger: 'blur' },
        ],
        opeationApiUrl: [
          {
            required: true,
            message: '请输入运营侧接口调用地址',
            trigger: 'blur',
          },
        ],
        bastionAddr: [
          { required: true, message: '请输入堡垒机登录地址', trigger: 'blur' },
        ],
        opeationAddr: [
          { required: true, message: '请输入运营侧登录地址', trigger: 'blur' },
        ],
      },
    }
  },
  mounted() {
    this.findAllplantform()
  },
  methods: {
    handleAdd() {
      this.activeName = null
      for (const key in this.ruleForm) {
        if (Object.hasOwnProperty.call(this.ruleForm, key)) {
          this.ruleForm[key] = null
        }
      }
    },
    handleChange(val) {
      this.ruleForm.type = val
    },
    handleTab(tab) {
      this.ruleForm = JSON.parse(JSON.stringify(this.tabList[tab._props.name]))
    },
    //新增
    async addPlantform() {
      const { code, msg } = await api.addPlantform(this.ruleForm)
      if (code == 200) {
        this.$message.success(msg)
        this.findAllplantform()
      }
    },
    // 查询
    async findAllplantform() {
      const newData = [
        {
          azoneId: 'bjdc-1-region',
          bastionAddr: 'http',
          bastionAk: 'aaaa',
          bastionInstanceId: '11111',
          bastionName: 'ceshi',
          bastionSk: 'ssss',
          bastionUrl: 'http',
          createTime: 1714123786000,
          currentStatus: '1',
          id: 1,
          name: '测试测试',
          opeationAddr: 'http',
          opeationAk: 'ssss',
          opeationApiUrl: 'http',
          opeationSk: 'aaaa',
          opsAddr: 'aa',
          regionId: 'bjdc-1',
          type: 1,
          updateTime: null,
        },
        {
          azoneId: 'bjdc-1-region',
          bastionAddr: 'http',
          bastionAk: 'aaaa',
          bastionInstanceId: '11111',
          bastionName: 'ceshi',
          bastionSk: 'ssss',
          bastionUrl: 'http',
          createTime: 1714123786000,
          currentStatus: '1',
          id: 2,
          name: '测试测试1',
          opeationAddr: 'http',
          opeationAk: 'ssss',
          opeationApiUrl: 'http',
          opeationSk: 'aaaa',
          opsAddr: 'aa',
          regionId: 'bjdc-1',
          type: 2,
          updateTime: null,
        },
      ]
      this.tabList = newData
      this.ruleForm = JSON.parse(JSON.stringify(this.tabList[this.activeName]))
      // const { code, msg, data } = await api.findAllplantform()
      // if (code == 200) {
      //   // if (data) {
      //   console.log(data, 'data')
      //     for (const key in this.ruleForm) {
      //       if (Object.hasOwnProperty.call(data, key)) {
      //         this.ruleForm[key] = data[key]
      //       }
      //     }
      //   }
      // }
    },
    //修改
    async updatePlantform() {
      const { code, msg, data } = await api.updatePlantform(this.ruleForm)
      if (code == 200) {
        this.$message.success(msg)
        this.findAllplantform()
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.ruleForm?.id ? this.updatePlantform() : this.addPlantform()
        } else {
          return false
        }
      })
    },
  },
}
</script>
<style lang="scss" scoped>
@import '~@/styles/variables.scss';
.setting-config {
  display: flex;
  height: 100%;
  padding: 10px 20px;
  margin: 0 20px;
  background-color: #fff;
  .tags {
    text-align: center;
    width: 200px;
    height: 100%;
    border-right: 1px solid #e1e2e5;
    .button {
      margin: 20px 0px;
    }
  }
  .right {
    padding: 0px 20px;
    flex: 1;
    overflow-y: scroll;
    .title {
      position: relative;
      margin: 15px 30px;
    }
    .title::before {
      position: absolute;
      top: 0px;
      left: -12px;
      content: '';
      width: 5px;
      height: 18px;
      background-color: rgba(79, 193, 176, 1);
    }
    ::v-deep .el-input {
      width: 60% !important;
    }
    .select {
      ::v-deep .el-input {
        width: 100% !important;
      }
    }
    .footer {
      text-align: center;
    }
  }
  ::v-deep .el-tabs__nav-wrap::after {
    display: none !important;
  }
  ::v-deep .el-tabs--left .el-tabs__active-bar.is-left {
    display: none !important;
  }
  ::v-deep .el-tabs--left .el-tabs__item.is-left {
    text-align: center !important;
  }
  ::v-deep .el-tabs--left .el-tabs__header.is-left {
    width: 100%;
    margin-right: 0px !important;
  }
}
</style>
