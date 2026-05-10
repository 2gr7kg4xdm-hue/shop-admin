<template>
  <el-drawer title="设置轮播图" v-model="drawerVisible" size="50%" destroy-on-close>
    <el-form :model="form" label-width="80px">
      <el-form-item label="轮播图">
        <ChooseImage :limit="9" v-model="form.banners"></ChooseImage>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submit" :loading="loading">提交</el-button>
      </el-form-item>
    </el-form>
    
  </el-drawer>
  
</template>

<script setup>
import ChooseImage from '@/components/ChooseImage.vue'
import { ref } from 'vue'
import { readGoods, setGoodsBanners } from '@/api/goods'
import { toast } from "@/utils/message"
const drawerVisible = ref(false)
const form = ref({
  banners: []
})
defineProps({
  limit: {
    type: Number,
    default: 1
  }
})
// 声明当前点击的商品id
const goodsId = ref(0)
// 打开设置轮播图抽屉
const open = async (row) => {
  row.bannersLoading = true
  goodsId.value = row.id
  try {
    const res = await readGoods(goodsId.value)
    form.value.banners = res.data.goodsBanner.map(item => item.url)
    drawerVisible.value = true
  } finally {
    row.bannersLoading = false
  }
}

const emit = defineEmits(['reload'])
const loading = ref(false)
// 提交
const submit = async () => {
  loading.value = true
  try {
    await setGoodsBanners(goodsId.value, form.value)
    toast('设置轮播图成功')
    drawerVisible.value = false
    emit('reload')
  } finally {
    loading.value = false
  }
}
defineExpose({
  open
})
</script>