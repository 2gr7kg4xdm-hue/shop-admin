<template>
  <div
v-loading="loading" class="bg-white p-4
   rounded"
>
    <div>
        <h3 class="bg-gray-100 p-3 mb-4 rounded">基础设置</h3>
      <el-form :model="form" label-width="160px">
        <el-form-item label="分销启用">
          <div>
            <el-radio-group v-model="form.distribution_open">
              <el-radio :value="1" border>
                是
              </el-radio>
              <el-radio :value="0" border>
                否
              </el-radio>
            </el-radio-group>
            <small class="text-gray-500 flex mt-1">关闭分销功能后不会再产生新的分销佣金，商城端分销入口会关闭。</small>
          </div>
        </el-form-item>
        <el-form-item label="分销海报图">
          <ChooseImage v-model="form.spread_banners" :limit="9" />
        </el-form-item>
      </el-form>
    </div>
    <div class="my-4">
        <h3 class="bg-gray-100 p-3 mb-4">返佣设置</h3>
      <el-form :model="form" label-width="160px">
        <el-form-item label="一级返佣比例">
          <div>
            <el-input v-model="form.store_first_rebate" placeholder="0-100" style="width: 70%;">
              <template #append>%</template>
            </el-input>
            <small class="text-gray-500 flex mt-1">订单交易成功后给上级返佣的比例0 - 100,例:5 = 反订单金额的5%</small>
          </div>
        </el-form-item>
          <el-form-item label="二级返佣比例">
            <div>
              <el-input v-model="form.store_second_rebate" placeholder="0-100" style="width: 70%;">
              <template #append>%</template>
            </el-input>
            <small class="text-gray-500 flex mt-1">订单交易成功后给上级返佣的比例0 - 100,例:5 = 反订单金额的5%</small>
            </div>
          </el-form-item>
          <el-form-item label="自购返佣">
            <div>
              <el-radio-group v-model="form.is_self_brokerage">
                <el-radio :value="1" border>
                  开启
                </el-radio>
                <el-radio :value="0" border>
                  关闭
                </el-radio>
              </el-radio-group>
              <small class="text-gray-500 flex mt-1">是否开启自购返佣（开启：分销员自己购买商品，享受一级返佣，上级享受二级返佣； 关闭：分销员自己购买商品没有返佣）</small>
            </div>
          </el-form-item>
      </el-form>
    </div>
    <div>
        <h3 class="bg-gray-100 p-3 mb-4">结算设置</h3>
      <el-form :model="form" label-width="160px">
        <el-form-item label="结算时间">
          <div>
            <el-input v-model="form.settlement_days" placeholder="0-100" style="width: 80%;">
              <template #prepend>订单完成后</template>
              <template #append>天</template>
            </el-input>
            <small class="text-gray-500 flex mt-1">订单交易成功后给上级返佣的比例0 - 100,例:5 = 反订单金额的5%</small>
          </div>
        </el-form-item>
        <el-form-item label="佣金到账方式">
          <div>
            <el-radio-group v-model="form.brokerage_method">
              <el-radio value="hand" border>
                手动到账
              </el-radio>
              <el-radio value="wx" border>
                自动到微信零钱
              </el-radio>
            </el-radio-group>
            <small class="text-gray-500 flex mt-1">关闭分销功能后不会再产生新的分销佣金，商城端分销入口会关闭。</small>
          </div>
        </el-form-item>
        <el-button type="primary" size="small" class="ml-40" :loading="loading" @click="submit">保存</el-button>
      </el-form>
    </div>
  </div>
</template>
<script setup>
import ChooseImage from '@/components/ChooseImage.vue'
import { getDistributionSetting, setDistributionSetting } from '@/api/distribution'
import { onMounted, reactive, ref } from 'vue'
import { toast } from '@/utils/message'

const form = reactive({
  "distribution_open": 1,
  "store_first_rebate": 10,
  "store_second_rebate": 20,
  "spread_banners": [
    'http://tangzhe123-com.oss-cn-shenzhen.aliyuncs.com/public/62710076cd93e.png'
  ],
  "is_self_brokerage": 1,
  "settlement_days": 7,
  "brokerage_method": "hand"
})
const loading = ref(false)
async function getData() {
  loading.value = true
  try {
    const res = await getDistributionSetting()
    for (const key in form) {
      form[key] = res.data[key]
    }
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())

// 保存操作
const submit = async () => {
  loading.value = true
  try {
    setDistributionSetting({
      ...form,
    })
    toast('修改成功')
    getData()
  } finally {
    loading.value = false
  }
}
</script>