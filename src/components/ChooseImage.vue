<template>
  <div v-if="modelValue && preview">
    <el-image v-if="typeof modelValue === 'string'" :src="modelValue" fit="cover"
      class="w-[100px] h-[100px] rounded border mr-2"></el-image>
    <div v-else class="flex flex-wrap">
      <div class="relative mx-1 mb-2 w-[100px] h-[100px]" v-for="(url, index) in modelValue" :key="index">
        <el-icon class="bg-white cursor-pointer rounded-full"
          style="position: absolute; top: 5px; right: 5px; z-index: 99;" @click="removeImage(url)">
          <CircleClose />
        </el-icon>
        <el-image :src="url" fit="cover" class="w-[100px] h-[100px] rounded border mr-2"></el-image>
      </div>
    </div>
  </div>
  <div v-if="preview" class="choose-image-btn" @click="open">
    <el-icon :size="25" class="text-gray-500">
      <Plus />
    </el-icon>
  </div>
  <el-dialog title="选择图片" v-model="dialogVisible" width="80%" top="5vh">
    <el-container class="bg-white rounded" style="height: 70vh;">
      <el-header class="image-header">
        <el-button type="primary" size="small" @click="handleOpenCreate">新增图书分类</el-button>
        <el-button type="warning" size="small" @click="handleUploadFile">上传图片</el-button>
      </el-header>
      <el-container>
        <ImageAside ref="imageAsideRef" @change="handleAsideChange"></ImageAside>
        <ImageMain :limit="limit" ref="imageMianRef" @choose="handleChoose" :isVisibleCheckbox="true"></ImageMain>
      </el-container>
    </el-container>
    <template #footer>
      <span>
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </span>
    </template>
  </el-dialog>

</template>

<script setup>
import { ref } from 'vue'
import ImageAside from '@/components/ImageAside.vue'
import ImageMain from '@/components/ImageMain.vue'
import { toast } from "@/utils/message"
const dialogVisible = ref(false)

const callbackFunction = ref(null)
const open = (callback = null) => {
  callbackFunction.value = callback
  dialogVisible.value = true
}
const close = () => dialogVisible.value = false

const imageAsideRef = ref(null)
const handleOpenCreate = () => {
  imageAsideRef.value.handleCreate()
}
const imageMianRef = ref(null)
const handleAsideChange = (image_class_id) => imageMianRef.value.loadImageList(image_class_id)

// 上传图片
const handleUploadFile = () => imageMianRef.value.uploadImageFile()

const imageUrl = ref([])
const handleChoose = (checkedImage) => {
  imageUrl.value = checkedImage.map(item => item.url)
}
const props = defineProps({
  modelValue: [String, Array],
  limit: {
    type: Number,
    default: 1
  },
  // 是否显示选择图片按钮
  preview: {
    type: Boolean,
    default: true
  }
})
const emit = defineEmits(['update:modelValue'])
const submit = () => {
  // 声明图片的url
  let value = []
  if (props.limit === 1) {
    value = imageUrl.value[0]
  } else {
    value = props.preview ? [...props.modelValue, ...imageUrl.value] : [...imageUrl.value]
    if (value.length > props.limit) {
      const limitImage = props.preview ? (props.limit - props.modelValue.length) : props.limit
      return toast(`最多还能选择${limitImage}张`)
    }
  }
  if (value && props.preview) {
    emit('update:modelValue', value)
  } 
  if(!props.preview && typeof callbackFunction.value === 'function') {
    callbackFunction.value(value)
  }
  // 关闭选择图片的弹框
  close()
}
// 点击删除轮播图
const removeImage = (url) => emit('update:modelValue', props.modelValue.filter(item => item !== url))

defineExpose({
  open
})
</script>

<style scoped>
.image-header {
  border-bottom: 1px solid #eeeeee;
  @apply flex items-center;
}

.choose-image-btn {
  @apply w-[100px] h-[100px] rounded border flex items-center justify-center cursor-pointer hover:bg-gray-100;
}
</style>