<template>
  <el-drawer v-model="showDrawer" :title="title" :close-on-click-modal="false" :size="size" :destroy-on-close="destroyOnClose">
    <div class="form-drawer">
      <div class="body">
        <slot></slot>
      </div>
      <div class="btn">
          <el-button type="primary" @click="submit" :loading="loading">{{ confirmText }}</el-button>
          <el-button @click="close" type="default">取消</el-button>
      </div>
    </div>
  </el-drawer>
  
</template>

<script setup>
import { ref } from 'vue'
// 把属性暴露出去
defineProps({
  title: {
    type: String
  },
  size: {
    type: String,
    default: '45%'
  },
  destroyOnClose: {
    type: Boolean,
    default: false
  },
  confirmText: {
    type: String,
    default: '提交'
  }
})
const showDrawer = ref(false)
// 打开抽屉
const open = () => showDrawer.value = true
// 关闭抽屉
const close = () => showDrawer.value = false
// 提交
const emit = defineEmits(['submit'])
const submit = () => emit('submit')
// loading
const loading = ref(false)
const showLoading = () => loading.value = true
const hideLoading = () => loading.value = false
// 把方法暴露给父组件
defineExpose({
  open,
  close,
  showLoading,
  hideLoading
})
</script>

<style scoped>
.form-drawer {
  width: 100%;
  height: 100%;
  position: relative;
  @apply flex flex-col;
}
.form-drawer .body {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  flex: 1;
  bottom: 50px;
  overflow-y: auto
}
.form-drawer .btn {
  @apply flex mt-auto items-center;
}
</style>