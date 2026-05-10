<template>
  <el-drawer title="设置轮播图" v-model="drawerVisible" size="50%" destroy-on-close>
    <el-form :model="form" label-width="80px">
      <el-form-item label="轮播图">
        <ChooseImage v-model="form.banners"></ChooseImage>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submit">提交</el-button>
      </el-form-item>
    </el-form>
    
  </el-drawer>
  
</template>

<script setup>
import ChooseImage from '@/components/ChooseImage.vue'
import { ref } from 'vue'
import { readGoods, setGoodsBanners } from '@/api/goods'
const drawerVisible = ref(false)
const form = ref({
  banners: []
})

// 提交
const submit = () => {

}
// 声明当前点击的商品id
const goodsId = ref(0)
// 打开设置轮播图抽屉
const open = async (row) => {
  goodsId.value = row.id
  const res = await readGoods(goodsId.value)
  form.banners = res.data.goodsBanner.map(item => item.url)
  console.log(form.banners)
  drawerVisible.value = true
}
defineExpose({
  open
})
</script>