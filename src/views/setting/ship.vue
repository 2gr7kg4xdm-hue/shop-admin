<template>
  <div v-loading="loading" class="bg-white p-4 rounded">
    <el-form :model="form" label-width="100px">
      <el-form-item label="物流查询key">
        <div>
          <el-input v-model="form.ship"></el-input>
          <small class="text-gray-500">
            用于查询物流信息，接口申请（仅供参考）
          </small>
        </div>
      </el-form-item>
        <el-button type="primary" size="small" class="ml-40" @click="submit" :loading="loading">保存</el-button>
    </el-form>
    
  </div>
</template>
<script setup>
import { getSysconfing, setSysconfing } from '@/api/sysconfig'
import { toast } from '@/utils/message.js'
import { onMounted, reactive, ref } from 'vue'

const form = reactive({
  "ship": ""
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
</script>