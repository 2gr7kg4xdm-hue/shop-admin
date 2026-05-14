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
        <template #default="{ row }">
          <el-popconfirm title="你确定要删除该商品吗？" confirm-button-text="确认" cancel-button-text="取消"
            @confirm="handleDelete(row)">
            <template #reference>
              <el-button :loading="row.loading" type="primary" size="small" text>删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    
  </FormDrawer>
</template>

<script setup>
import { toast } from '@/utils/message.js'
import FormDrawer from '@/components/FormDrawer.vue'
import { getCategoryGoods, deleteCategoryGoods } from '@/api/category'
import { ref } from 'vue'

const formDrawerRef = ref(null)
const categoryId = ref(0)
const tableData = ref([])
const open = async (item) => {
  item.goodsDrawerLoading = true
  categoryId.value = item.id
  try {
    await getData()
    formDrawerRef.value.open()
  } finally {
  item.goodsDrawerLoading = false
  }
}
// 封装获取数据的函数
function getData() {
  return getCategoryGoods(categoryId.value).then(res => {
    tableData.value = res.data.map(item => {
      item.loading = false
      return item
    })
  })
}
// 删除商品
const handleDelete = async (row) => {
  row.loading = true
  await deleteCategoryGoods(row.id)
  toast('删除成功')
  getData()
}
defineExpose({
  open
})
</script>