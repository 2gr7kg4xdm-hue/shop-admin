<template>
  <el-upload class="upload-demo" drag :action=updateFileInternet multiple :headers="{ token: userStore.token }"
    name="img" :data="data" :on-success="uploadSuccess" :on-error="uploadError">
    <el-icon class="el-icon--upload"><upload-filled /></el-icon>
    <div class="el-upload__text">
      Drop file here or <em>click to upload</em>
    </div>
    <template #tip>
      <div class="el-upload__tip">
        jpg/png files with a size less than 500kb
      </div>
    </template>
  </el-upload>
</template>

<script setup>
import { useUserStore } from '@/store/user.js'
import { updateFileInternet } from '@/api/image'
import { toast } from '@/utils/message.js'
const userStore = useUserStore()
defineProps({
  data: Object
})

const emit = defineEmits(['success'])
const uploadSuccess = (response, uploadFile, uploadFiles) => {
  emit('success', response, uploadFile, uploadFiles)
}
const uploadError = (error, uploadFile, uploadFiles) => {
  const msg = JSON.parse(error.message).msg || '上传失败'
  toast(msg, 'error')
}
</script>