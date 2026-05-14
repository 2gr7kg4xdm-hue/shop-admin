<template>
  <FormDrawer ref="formDrawerRef" title="推荐产品">
    <el-table :data="tableData" border stripe style="width: 100%;">
      <el-table-column prop="goods_id" label="ID" width="60" />
      <el-table-column label="商品封面" width="180">
        <template #default="{ row }">
          <el-image :src="row.cover" fit="fill" :lazy="true" style="width: 64px; height: 64px;"></el-image>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="商品名称" width="180" />
      <el-table-column label="操作">
        <el-button type="primary" text size="small">删除</el-button>
        
      </el-table-column>
    </el-table>
    
  </FormDrawer>
</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import { getCategoryGoods } from '@/api/category'
import { ref } from 'vue'

const formDrawerRef = ref(null)
const categoryId = ref(0)
const tableData = ref([])
const open = async (item) => {
  categoryId.value = item.id
  try {
    await getData()
    formDrawerRef.value.open()
  } finally {

  }
}
function getData() {
  return getCategoryGoods(categoryId.value).then(res => tableData.value = res.data)
}
defineExpose({
  open
})
</script>