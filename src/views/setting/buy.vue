<template>
  <div v-loading="loading" class="bg-white p-4 rounded">
    <el-form :model="form" label-width="160px">
      <el-tabs v-model="activeName">
        <el-tab-pane label="支付设置" name="first">
          <el-table :data="tableData" border stripe>
            <el-table-column label="支付方式">
              <template #default="{ row }">
                <div class="flex items-center">
                  <el-image :src="row.src" fit="fill" :lazy="true" class="mr-3 rounded" style="width: 40px; height: 40px;"></el-image>
                  <div>
                    <h6>{{ row.name }}</h6>
                    <small class="flex text-gray-500">{{ row.desc }}</small>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" align="center">
              <template #default="{ row }">
                <el-button type="primary" size="small" text>配置</el-button>
              </template>
            </el-table-column>
          </el-table>
          
        </el-tab-pane>
        <el-tab-pane label="购物设置" name="second">
          <el-form-item label="默认上传方式">
          </el-form-item>
          <el-form-item label="Bucket">
          </el-form-item>
          <el-form-item label="ACCESS_KEY">
          </el-form-item>
          <el-button type="primary" size="small" class="ml-40" @click="submit" :loading="loading">保存</el-button>
        </el-tab-pane>
      </el-tabs>
      
    </el-form>


  </div>
</template>
<script setup>
import { getSysconfing, setSysconfing } from '@/api/sysconfig'
import { onMounted, reactive, ref } from 'vue'
import AlipayImg from '@/assets/alipay.png'
import WepayImg from '@/assets/wepay.png'
const tableData = [
  {
    name: '支付宝支付',
    desc: '该系统支持即时到账接口',
    src: AlipayImg,
    key: 'alipay'
  },
  {
    name: '微信支付',
    desc: '该系统支持微信网页支付和扫码支付',
    src: WepayImg,
    key: 'wxpay'
  }
]
const activeName = ref('first')
const form = reactive({
  "close_order_minute": 0,
  "auto_received_day": 0,
  "after_sale_day": 0,
  "alipay": {
    "app_id": "",
    "ali_public_key": "",
    "private_key": ""
  },
  "wxpay": {
    "app_id": "",       // 公众号 APPID
    "miniapp_id": "",   // 小程序 APPID
    "secret": "",       // 小程序secret
    "appid": "",        // appid
    "mch_id": "",       // 商户号
    "key": "",          // API 密钥
    "cert_client": "",
    "cert_key": ""
  }
})
const loading = ref(false)
async function getData() {
  loading.value = true
  try {
    const res = await getSysconfing()
    for (const key in form) {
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
    })
    toast('修改成功')
    getData()
  } finally {
    loading.value = false
  }
}
</script>