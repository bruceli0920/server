<template>
  <el-dialog
    :title="title[titleData]"
    :visible.sync="dialogVisible"
    width="45%"
    :before-close="closeDialog"
  >
    <el-form
      :model="form"
      :rules="rules"
      ref="ruleForm"
      label-width="180px"
      label-position="center"
    >
      <el-form-item label="平台名称：" prop="name">
        <el-input
          v-model="form.name"
          placeholder="请输入名称"
          :disabled="titleData == 2"
        ></el-input>
      </el-form-item>
      <el-form-item label="平台类型：" prop="type" class="select">
        <el-select
          v-model="form.type"
          placeholder="请选择"
          :disabled="titleData == 1 || titleData == 2"
          @change="handleChange(form.type, 'type')"
        >
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="系统类别：" prop="category" class="select">
        <el-select
          v-model="form.category"
          placeholder="请选择"
          :disabled="titleData == 1 || titleData == 2"
          @change="handleChange(form.category, 'category')"
        >
          <el-option
            v-for="item in platformOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="登录地址：" prop="address">
        <el-input
          v-model="form.address"
          placeholder="请输入登录地址"
          :disabled="titleData == 2"
        ></el-input>
      </el-form-item>
      <!-- 运营侧 -->
      <div v-if="form.category == 1">
        <el-form-item label="运营侧接口调用地址：" prop="apiUrl">
          <el-input
            v-model="form.apiUrl"
            placeholder="请输入登录地址"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="AccessKey：" prop="accessKey">
          <el-input
            v-model="form.accessKey"
            placeholder="请输入AccessKey"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="AccessKeySecret：" prop="secretKey">
          <el-input
            v-model="form.secretKey"
            placeholder="请输入AccessKeySecret"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="regionId：" prop="regionId">
          <el-input
            v-model="form.regionId"
            placeholder="请输入regionId"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="zoneId：" prop="azoneId">
          <el-input
            v-model="form.azoneId"
            placeholder="请输入zoneId"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
      </div>
      <!-- 堡垒机 -->
      <div v-if="form.category == 3">
        <el-form-item label="bastionUrl" prop="apiUrl">
          <el-input
            v-model="form.apiUrl"
            placeholder="请输入bastionUrl"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="bastionAk" prop="accessKey">
          <el-input
            v-model="form.accessKey"
            placeholder="请输入bastionAk"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
        <el-form-item label="bastionSk" prop="secretKey">
          <el-input
            v-model="form.secretKey"
            :disabled="titleData == 2"
            placeholder="请输入bastionSk"
          ></el-input>
        </el-form-item>
        <el-form-item label="bastionInstanceId" prop="instanceId">
          <el-input
            v-model="form.instanceId"
            placeholder="请输入bastionInstanceId"
            :disabled="titleData == 2"
          ></el-input>
        </el-form-item>
      </div>
      <div class="extend" v-if="isShow">
        <el-form-item label="扩展属性参数名称"> </el-form-item>
        <div class="input" v-for="(item, index) in form.list" :key="index">
          名称：
          <el-input v-model="item.name" :disabled="titleData == 2"></el-input>
          属性值：
          <el-input v-model="item.value" :disabled="titleData == 2"></el-input>
          <i class="el-icon-circle-close" @click="handleDele(index)" v-if="!(titleData == 2)"></i>
        </div>
      </div>
      <el-button
        type="success"
        plain
        style="margin-left: 60px"
        @click="handleAdd"
        :disabled="titleData == 2"
        >+ 扩展属性</el-button
      >
      <i
        title="使用扩展属性，您可以添加文本及对应值，将他们作为数据库中的对象或数据库中自身的属性！"
        class="el-icon-info"
        style="
          margin-left: 10px !important;
          color: red !important;
          cursor: pointer;
        "
      ></i>
    </el-form>
    <span slot="footer" class="dialog-footer" v-if="!(titleData == 2)">
      <el-button @click="closeDialog">取 消</el-button>
      <el-button type="primary" @click="confirm('ruleForm')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import api from "@/api/platform";
import { mapGetters } from "vuex";
import _ from "lodash";
export default {
  props: ["detailData", "dialogVisible", "titleData"],
  computed: {
    ...mapGetters(["userName"]),
  },
  data() {
    return {
      isShow: false,
      options: [
        {
          value: 1,
          label: "国网云(阿里)",
        },
        {
          value: 2,
          label: "国网云(华为)",
        },
      ],
      platformOptions: [
        {
          value: 1,
          label: "运营侧",
        },
        {
          value: 2,
          label: "运维侧",
        },
        {
          value: 3,
          label: "堡垒机",
        },
      ],
      title: ["新增系统配置", "修改系统配置", "查看系统配置"],
      form: {
        name: null,
        type: null, //平台类别： 1阿里 2 华为
        category: null, //系统类别：1运营侧  2运维侧 3 堡垒机
        address: null,
        apiUrl: null,
        accessKey: null,
        secretKey: null,
        regionId: null,
        azoneId: null,
        instanceId: null,
        list: [],
        extendedInformation: [],
      },
      rules: {
        name: [{ required: true, message: "请输入名称", trigger: "blur" }],
        type: [{ required: true, message: "请选择平台类型", trigger: "change" }],
        category: [{ required: true, message: "请选择系统类别", trigger: "change" }],
        address: [{ required: true, message: "请输入登录地址", trigger: "blur" }],
        apiUrl: [{ required: true, message: "请输入运营侧接口调用地址", trigger: "blur" }],
        accessKey: [{ required: true, message: "请输入accessKey", trigger: "blur" }],
        secretKey: [{ required: true, message: "请输入AccessKeySecret", trigger: "blur" }],
        regionId: [{ required: true, message: "请输入regionId", trigger: "blur" }],
        azoneId: [{ required: true, message: "请输入zoneId", trigger: "blur" }],
        instanceId: [{ required: true, message: "请输入bastionInstanceId", trigger: "blur" }],
      },
    };
  },
  mounted() {
    this.echoData();
  },
  methods: {
    handleAdd() {
      this.isShow = true;
      this.form.list.push({ name: null, value: null });
    },
    handleDele(index) {
      this.form.list.splice(index, 1);
      if (!this.form.list.length) {
        this.isShow = false;
      }
    },
    handleChange(val, name) {
      if (name == "category") {
        this.form.category = val;
      } else {
        this.form.type = val;
      }
    },
    //新增题目
    async addSupports() {
      this.form.extendedInformation = JSON.stringify(
        _.cloneDeep(this.form.list)
      );
      const { list, ...data } = this.form;
      const { code, msg } = await api.addSupports(data);
      if (code == 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    // 编辑数据回显
    echoData() {
      if (this.detailData) {
        for (const key in this.form) {
          if (Object.hasOwnProperty.call(this.detailData, key)) {
            this.form[key] = this.detailData[key];
            if (key == "extendedInformation") {
              this.form[key] = JSON.parse(this.detailData[key]);
              this.form.list = _.cloneDeep(this.form[key]);
              if (this.form.list.length) this.isShow = true;
            }
            this.form.id = this.detailData.id;
          }
        }
      }
    },
    confirm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.detailData ? this.updateSupports() : this.addSupports(); // 判断是编辑还是新增
        } else {
          return false;
        }
      });
    },
    // 修改
    async updateSupports() {
      this.form.extendedInformation = JSON.stringify(
        _.cloneDeep(this.form.list)
      );
      const { list, ...data } = this.form;
      const { msg, code } = await api.updateSupports(data);
      if (code === 200) {
        this.$message.success(msg);
        this.closeDialog();
      } else {
        this.$message.error(msg);
      }
    },
    // 关闭弹窗
    closeDialog() {
      this.$refs["ruleForm"].resetFields();
      this.$emit("closeDialog", false);
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-input,
::v-deep .el-select,
::v-deep .el-date-editor {
  width: 80% !important;
}

.select {
  ::v-deep .el-input {
    width: 100% !important;
  }
}
::v-deep .el-dialog__body {
  max-height: 500px;
  overflow-y: scroll;
}
.extend {
  ::v-deep .el-form-item {
    margin-bottom: 0px !important;
  }
  .input {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    ::v-deep .el-input {
      width: 200px !important;
      margin-right: 20px !important;
    }
  }
  ::v-deep .el-icon-circle-close {
    color: #333;
  }
}
</style>

