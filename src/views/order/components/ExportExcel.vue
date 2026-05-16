<template>
  <el-drawer title="导出订单" v-model="drawerVisible" size="40%">
    <el-form :model="form">
      <el-form-item label="订单类型">
        <el-select v-model="form.tab" placeholder="请选择">
          <el-option v-for="item in tabbars" :key="item.key" :label="item.name" :value="item.key">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="日期范围">
        <el-date-picker v-model="form.time" type="daterange" range-separator="至" start-placeholder="开始日期"
          end-placeholder="结束日期" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="exportBtn" :loading="loading">导出</el-button>
      </el-form-item>
    </el-form>

  </el-drawer>

</template>

<script setup>
import { reactive, ref } from 'vue'
import { exportExcel } from '@/api/order'
import { toast } from '@/utils/message'
defineProps({
  tabbars: {
    type: Array,
    default: () => []
  }
})
const form = reactive({
  tab: null,
  time: ''
})
const drawerVisible = ref(false)
const open = () => drawerVisible.value = true
const close = () => drawerVisible.value = false
// 点击导出按钮
const loading = ref(false)
const exportBtn = async () => {
  if (form.tab === '') return toast('订单类型不能为空', 'error')
  let starttime = null
  let endtime = null 
  if (form.time && Array.isArray(form.time)) {
    starttime = form.time[0]
    endtime = form.time[1]
  }
  loading.value = true
  try {
    const res = await exportExcel({
      tab: form.tab,
      starttime,
      endtime
    })
    const url = window.URL.createObjectURL(new Blob([ res ]))
    const link = document.createElement('a')
    link.style.display = 'none'
    link.href = url
    const filename = (new Date()).getTime() + '.xlsx'
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
  } finally {
    loading.value = false
  }
}
defineExpose({
  open
})
</script>