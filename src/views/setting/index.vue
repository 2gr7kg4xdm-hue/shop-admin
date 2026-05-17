<template>
  <div v-loading="loading" class="bg-white p-4
   rounded">
    <el-form :model="form" label-width="160px">
      <el-tabs v-model="activeName">
        <el-tab-pane label="注册与访问" name="first">
          <el-form-item label="是否允许注册会员">
            <el-radio-group v-model="form.open_reg">
              <el-radio :value="1" border>
                是
              </el-radio>
              <el-radio :value="0" border>
                否
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="注册类型">
            <el-radio-group v-model="form.reg_method">
              <el-radio value="username" border>
                普通注册
              </el-radio>
              <el-radio value="phone" border>
                手机注册
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="密码最小长度">
            <el-input v-model="form.password_min" style="width: 30%;" placeholder="密码最小长度" type="number"></el-input>
          </el-form-item>
          <el-form-item label="强制密码复杂度">
            <el-checkbox-group v-model="form.password_encrypt">
              <el-checkbox value="0" border>
                数字
              </el-checkbox>
              <el-checkbox value="1" border>
                大写字母
              </el-checkbox>
              <el-checkbox value="2" border>
                小写字母
              </el-checkbox>
              <el-checkbox value="3" border>
                符号
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane label="上传设置" name="second">
          <el-form-item label="默认上传方式">
            <el-radio-group v-model="form.upload_method">
              <el-radio value="oss" border>
                对象存储
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="Bucket">
            <el-input v-model="form.upload_config.Bucket" placeholder="Bucket" style="width: 30%;"></el-input>
          </el-form-item>
          <el-form-item label="ACCESS_KEY">
            <el-input v-model="form.upload_config.ACCESS_KEY" placeholder="ACCESS_KEY" style="width: 30%;"></el-input>
          </el-form-item>
          <el-form-item label="SECRET_KEY">
            <el-input v-model="form.upload_config.SECRET_KEY" placeholder="SECRET_KEY" style="width: 30%;"></el-input>
          </el-form-item>
          <el-form-item label="空间域名">
            <el-input v-model="form.upload_config.http" placeholder="http" style="width: 30%;"></el-input>
            <small class="text-gray-500 flex mt-1">请补全http:// 或 https://</small>
          </el-form-item>
          
        </el-tab-pane>
        <el-tab-pane label="Api安全" name="third">
          <el-form-item label="是否开启API安全">
            <el-radio-group v-model="form.api_safe">
              <el-radio :value="1" border>
                开启
              </el-radio>
              <el-radio :value="0" border>
                关闭
              </el-radio>
            </el-radio-group>
            <small class="text-gray-500 flex mt-1">api安全功能开启之后调用前端api需要传输签名串</small>
          </el-form-item>
          <el-form-item label="秘钥">
            <el-input v-model="form.api_secret" placeholder="秘钥" style="width: 50%;"></el-input>
            <small               class="text-gray-500 flex mt-1">秘钥设置关系系统中api调用传输签名串的编码规则，以及会员token解析，请慎重设置，注意设置之后对应会员要求重新登录获取token</small>
          </el-form-item>
          
        </el-tab-pane>
      </el-tabs>
      <el-button type="primary" size="small" class="ml-40" @click="submit" :loading="loading">保存</el-button>
    </el-form>
    

  </div>
</template>
<script setup>
import { getSysconfing, setSysconfing } from '@/api/sysconfig'
import { onMounted, reactive, ref } from 'vue'

const activeName = ref('first')
const form = reactive({
  "open_reg": 1,
  "reg_method": "username",
  "password_min": 7,
  "password_encrypt": [],
  "upload_method": "oss",
  "upload_config": {
    "Bucket": "",
    "ACCESS_KEY": "",
    "SECRET_KEY": "",
    "http": ""
  },
  "api_safe": 1,
  "api_secret": "",
})
const loading = ref(false)
async function getData() {
  loading.value = true
  try {
    const res = await getSysconfing()
    for(const key in form) {
      form[key] = res.data[key]
    }
    form.password_encrypt = res.data.password_encrypt.split(',')
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())

// 保存操作
const submit = async () => {
  loading.value = true
  try {
    setSysconfing({
      ...form,
      password_encrypt: form.password_encrypt.join(',')
    })
    toast('修改成功')
    getData()
  } finally {
    loading.value = false
  }
}
</script>