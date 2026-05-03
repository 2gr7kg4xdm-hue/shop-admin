<template>
  <div class="aside-list" :class="{ active: active}">
    <span class="truncate"><slot></slot></span>
    <el-button class="ml-auto" text type="primary" size="small" @click="$emit('edit')">
      <el-icon :size="16"><Edit /></el-icon>
    </el-button>
    <el-button text type="primary" size="small" @click="$emit('close')">
      <el-icon :size="16"><Close /></el-icon>
    </el-button>
  </div>
</template>

<script setup>
defineProps({
  active: {
    type: Boolean,
    default: false
  }
})
defineEmits(['edit', 'close'])
</script>

<style>
.aside-list {
  border-bottom: 1px solid #f4f4f4;
  cursor: pointer;
  @apply flex items-center p-3 text-sm text-gray-600;
}
.aside-list:hover, .active {
  @apply bg-blue-50;
}
</style>