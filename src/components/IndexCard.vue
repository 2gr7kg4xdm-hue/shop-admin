<template>
  <el-card shadow="never" class="mt-3">
    <template #header>
      <div class="flex justify-between">
        <span class="text-sm">{{ title }}</span>
        <el-tag type="danger">
          {{ tip }}
        </el-tag>
      </div>
    </template>
    <el-row :gutter="20">
      <el-col v-for="(item, index) in datas" :key="index" :span="6" :offset="0">
          <el-card shadow="hover" class="border-0 inner-card">
            <div class="flex flex-col justify-center items-center">
            <span class="text-xl mb-2">{{ item.value }}</span>
            <span class="text-xs text-gray-500">{{ item.label }}</span>
          </div>
          </el-card>
          
        </el-col>
      </el-row>
      
  </el-card>
  
</template>

<script setup>
defineProps({
  title: String,
  tip: String,
  datas: Array
})
</script>

<style scoped>
.inner-card :deep(.el-card__body) {
  @apply bg-gray-50;
}
</style>