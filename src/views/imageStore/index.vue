<template>
  <el-container class="bg-white rounded" :style="{ height: (h + 'px')}">
    <el-header class="image-header">
      <el-button type="primary" size="small" @click="handleOpenCreate">新增图书分类</el-button>
      <el-button type="warning" size="small" @click="handleUploadFile">上传图片</el-button>
      
    </el-header>
    <el-container>
      <ImageAside ref="imageAsideRef" @change="handleAsideChange"></ImageAside>
      <ImageMain ref="imageMianRef"></ImageMain>
      
    </el-container>
  </el-container>
</template>

<script setup>
import ImageAside from '@/components/ImageAside.vue'
import ImageMain from '@/components/ImageMain.vue'
import { ref } from 'vue'
const windowHeight = window.innerHeight || document.body.clientHeight
const h = windowHeight -64 -44 -40

const imageAsideRef = ref(null)
const handleOpenCreate = () => {
  imageAsideRef.value.handleCreate()
}
const imageMianRef = ref(null)
const handleAsideChange = (image_class_id) => imageMianRef.value.loadImageList(image_class_id) 

// 上传图片
const handleUploadFile = () => imageMianRef.value.uploadImageFile()
</script>

<style scoped>
.image-header {
  border-bottom: 1px solid #eeeeee;
  @apply flex items-center;
}
</style>