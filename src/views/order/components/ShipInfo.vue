<template>
  <el-drawer title="物流信息" v-model="drawerVisible" size="30%">
  </el-drawer>
  
</template>

<script setup>
import { ref } from 'vue'
import { getShipInfo } from '@/api/order'
const drawerVisible = ref(false)

const open = (id) => {
  return getShipInfo(id).then(res=> {
    console.log(res)
    drawerVisible.value = true
  })
}
defineExpose({
  open
})
</script>