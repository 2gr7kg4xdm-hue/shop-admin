<template>
  <div v-loading="loading" class="bg-white p-4 rounded">
    <el-form :model="form" label-width="160px">
      <el-tabs v-model="activeName">
        <el-tab-pane label="支付设置" name="first">
          <el-table :data="tableData" border stripe>
            <el-table-column label="支付方式">
              <template #default="{ row }">
                <div class="flex items-center">
                  <el-image :src="row.src" fit="fill" :lazy="true" class="mr-3 rounded"
                    style="width: 40px; height: 40px;"></el-image>
                  <div>
                    <h6>{{ row.name }}</h6>
                    <small class="text-gray-500">{{ row.desc }}</small>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150" align="center">
              <template #default="{ row }">
                <el-button type="primary" size="small" text @click="openFormDrawer(row.key)">配置</el-button>
              </template>
            </el-table-column>
          </el-table>

        </el-tab-pane>
        <el-tab-pane label="购物设置" name="second">
            <el-form-item label="未支付订单">
              <div style="width: 100%;">
                <el-input v-model="form.close_order_minute" placeholder="未支付订单" type="number" style="width: 60%;">
                  <template #append>
                    分钟后自动关闭
                  </template>
                </el-input>
                <small class="text-gray-500" style="display: block;">
                  订单下单未付款，n分钟后自动关闭，设置0不自动关闭
                </small>
              </div>
            </el-form-item>
          <el-form-item label="已发货订单">
            <div style="width: 100%;">
              <el-input v-model="form.auto_received_day" placeholder="已发货订单" type="number" style="width: 60%;">
                <template #append>
                  天后自动确认收货
                </template>
              </el-input>
              <small class="text-gray-500" style="display: block;">
                如果在期间未确认收货，系统自动完成收货，设置0不自动收货
              </small>
            </div>
          </el-form-item>
          <el-form-item label="已完成订单">
            <div style="width: 100%;">
              <el-input v-model="form.after_sale_day" placeholder="已完成订单" type="number" style="width: 60%;">
                <template #append>
                  天内允许申请售后
                </template>
              </el-input>
              <small class="text-gray-500" style="display: block;">
                订单完成后 ，用户在n天内可以发起售后申请，设置0不允许申请售后
              </small>
            </div>
          </el-form-item>
          <el-button type="primary" size="small" class="ml-40" @click="submit" :loading="loading">保存</el-button>
        </el-tab-pane>
      </el-tabs>
    </el-form>
    <FormDrawer @submit="submit" ref="formDrawerRef" title="配置">
      <div v-if="key === 'alipay'">
        <el-form :model="form" label-width="80px">
          <el-form-item label="app_id">
            <el-input v-model="form.alipay.app_id" style="width: 80%;"></el-input>
          </el-form-item>
          <el-form-item label="公钥">
            <el-input v-model="form.alipay.ali_public_key" style="width: 80%;" placeholder="公钥" type="textarea"
              :rows="4"></el-input>
          </el-form-item>
          <el-form-item label="私钥">
            <el-input v-model="form.alipay.private_key" style="width: 80%;" placeholder="私钥" type="textarea"
              :rows="4"></el-input>
          </el-form-item>
        </el-form>
      </div>
      <div v-else>
        <el-form :model="form" label-width="130px">
          <el-form-item label="公众号 APPID">
            <el-input v-model="form.wxpay.app_id" style="width: 70%;" placeholder="公众号 APPID"></el-input>
          </el-form-item>
          <el-form-item label="小程序 APPID">
            <el-input v-model="form.wxpay.miniapp_id" style="width: 70%;" placeholder="小程序 APPID"></el-input>
          </el-form-item>
          <el-form-item label="小程序 secret">
            <el-input v-model="form.wxpay.secret" style="width: 70%;" placeholder="小程序 secret"></el-input>
          </el-form-item>
          <el-form-item label="appid">
            <el-input v-model="form.wxpay.appid" style="width: 70%;" placeholder="appid"></el-input>
          </el-form-item>
          <el-form-item label="商户号">
            <el-input v-model="form.wxpay.mch_id" style="width: 70%;" placeholder="商户号"></el-input>
          </el-form-item>
          <el-form-item label="API 密钥">
            <el-input v-model="form.wxpay.key" placeholder="API 密钥"></el-input>
          </el-form-item>
          <el-form-item label="cert_client">
            <el-upload 
            :action="updateAction"
            :limit="1"
            :headers="{
              token: userStore.token
            }"
            accpet=".pem"
            :on-success="updateClientSuccess"
            :on-error="uploadError"
            >
              <el-button type="primary">点击上传</el-button>
              <template #tip>
                <p class="text-rose-500">{{ form.wxpay.cert_client ? form.wxpay.cert_client : '还未配置' }}</p>
                <div class="el-upload__tip text-sm">
                  例如：apiclient_cert.pem
                </div>
              </template>
            </el-upload>
          </el-form-item>
          <el-form-item label="cert_key">
            <el-upload :action="updateAction" :limit="1" :headers="{
              token: userStore.token
            }" accpet=".pem" :on-success="updateKeySuccess" :on-error="uploadError">
              <el-button type="primary">点击上传</el-button>
              <template #tip>
                <p class="text-rose-500">{{ form.wxpay.cert_key ? form.wxpay.cert_key : '还未配置' }}</p>
                <div class="el-upload__tip text-sm">
                  apiclient_key.pem
                </div>
              </template>
            </el-upload>
          </el-form-item>
        </el-form>
      </div>
    </FormDrawer>
  </div>
</template>
<script setup>
import { useUserStore } from '@/store/user'
import FormDrawer from '@/components/FormDrawer.vue'
import { getSysconfing, setSysconfing, updateAction } from '@/api/sysconfig'
import { toast } from '@/utils/message.js'
import { onMounted, reactive, ref } from 'vue'
import AlipayImg from '@/assets/alipay.png'
import WepayImg from '@/assets/wepay.png'
const userStore = useUserStore()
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
    await setSysconfing({
      ...form,
    })
    toast('修改成功')
    getData()
  } finally {
    loading.value = false
  }
}

const formDrawerRef = ref(null)
const key = ref('')
// 打开配置抽屉
const openFormDrawer = (k) => {
  key.value = k
  formDrawerRef.value.open()
}
const updateClientSuccess = (response, uploadFile, uploadFiles) => {
  form.wxpay.cert_client = response.data
}
const updateKeySuccess = (response, uploadFile, uploadFiles) => {
  form.wxpay.cert_key = response.data
}
const uploadError = (error) => {
  const msg = JSON.parse(error.message).msg || '上传失败'
  toast(msg, 'error')
}
</script>