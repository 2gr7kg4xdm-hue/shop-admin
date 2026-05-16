<template>
  <el-drawer title="物流信息" v-model="drawerVisible" size="40%">
    <el-card shadow="never" class="!border-0 mb-5">
      <div class="flex items-center">
        <el-image :src="info.logo" fit="fill" :lazy="true" class="rounded mr-2 border" style="width: 60px; height: 60px;"></el-image>
        <div>
          <p class="text-sm mb-2">物流公司：{{ info.typename }}</p>
          <p class="text-sm">物流单号：{{ info.number }}</p>
        </div>
      </div>
    </el-card>
    <el-card shadow="never" class="!border-0 !border-t ml-[-40px]">
      <el-timeline>
        <el-timeline-item v-for="(item, index) in info.list" :key="index" :timestamp="item.time" placement="top">
          {{ item.status }}
        </el-timeline-item>
      </el-timeline>
    </el-card>
    
  </el-drawer>
  
</template>

<script setup>
import { ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getShipInfo } from '@/api/order'
const drawerVisible = ref(false)

// 获取物流信息
const info = ref({})
const open = (id) => {
  return getShipInfo(id).then(res=> {
    if(res.data.status !== 0) return toast(res.data.msg, 'error')
    info.value = res.data.result
  console.log(info.value)
    drawerVisible.value = true
  })
}
defineExpose({
  open
})
</script>