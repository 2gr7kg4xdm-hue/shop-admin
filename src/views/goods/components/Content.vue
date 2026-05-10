<template>
  <FormDrawer ref="formDrawerRef" title="设置商品详情" destroy-on-close @submit="submit">
    <el-form :model="form">
      <el-form-item>
        <TinymceEditor v-model="form.content"></TinymceEditor>
      </el-form-item>
    </el-form>
  </FormDrawer>
</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import { ref } from 'vue'
import TinymceEditor from '@/components/TinymceEditor.vue'
import { readGoods, updateGoods } from '@/api/goods'
import { toast } from "@/utils/message"
const form = ref({
  content: ''
})
defineProps({
  limit: {
    type: Number,
    default: 1
  }
})
const formDrawerRef = ref(null)

// 声明当前点击的商品id
const goodsId = ref(0)
// 打开设置商品详情抽屉
const open = async (row) => {
  row.contentLoading = true
  goodsId.value = row.id
  try {
    const res = await readGoods(goodsId.value)
    form.value.content = res.data.content
    formDrawerRef.value.open()
  } finally {
    row.contentLoading = false
  }
}

const emit = defineEmits(['reload'])
// 提交
const submit = async () => {
  formDrawerRef.value.showLoading()
  try {
    await updateGoods(goodsId.value, form.value)
    toast('设置商品详情成功')
    formDrawerRef.value.close()
    emit('reload')
  } finally {
    formDrawerRef.value.hideLoading()
  }
}
defineExpose({
  open
})
</script>
