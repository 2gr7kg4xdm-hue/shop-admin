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
        <el-button type="primary" @click="exportData" :loading="laoding">导出</el-button>
      </el-form-item>
    </el-form>
    
  </el-drawer>
  
</template>

<script setup>
import { ref } from 'vue'
defineProps({
  tabbars: {
    type: Array,
    default: () => []
  }
})
const form = ref({
  tab: null,
  time: ''
})
const drawerVisible = ref(false)
const open = () => drawerVisible.value = true
const close = () => drawerVisible.value = true
// 点击导出按钮
const laoding = ref(false)
const exportData = () => {

}
defineExpose({
  open
})
</script>