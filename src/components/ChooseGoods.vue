<template>
  <el-dialog title="商品选择" v-model="dialogVisible" width="80%" destroy-on-close>
    <el-table @selection-change="handleSectionChange" ref="tableRef" :data="tableData" stripe style="width: 100%; height: 420px;" class="mb-5" v-loading="loading">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="title" label="商品" >
        <template #default="{ row }">
          <div class="flex">
            <el-image class="mr-3" :src="row.cover" fit="cover" style="width: 50px; height: 50px;"></el-image>
            <div class="flex-1">
              <h5>{{ row.title }}</h5>
              <div>
                <p class="text-gray-400 text-xs mb-1">分类：{{ row.category ? row.category.name : '未分类' }}</p>
                <p class="text-gray-400 text-xs">创建时间：{{ row.category?.create_time }}</p>
              </div>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="总库存" width="90" align="center">
        <template #default="{ row }">
          <span>{{ row.stock }}</span>
        </template>
      </el-table-column>
      <el-table-column label="单价（元）" width="150" align="center">
        <template #default="{ row }">
          <span class="text-rose-500">￥{{ row.min_price }}</span>
          <el-divider direction="vertical"></el-divider>
          <span class="text-gray-500">￥{{ row.min_oprice }}</span>
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
      <span>
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="submit">确认</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { useInitTable } from '@/composables/useCommon'
import { getGoodsList } from '@/api/goods'
const dialogVisible = ref(false)
const callbackFunction = ref(null)
// 打开弹框
const open = (callback = null) => {
  callbackFunction.value = callback
  dialogVisible.value = true
}
// 关闭弹框
const close = () => {
  dialogVisible.value = false
}
const {
  searchForm,
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  tableRef,
  handleSectionChange,
  handleMultiDelete,
  multiSectionIds
} = useInitTable({
  searchForm: {
    tab: 'all',
    title: '',
    category_id: null,
  },
  getList: getGoodsList,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list
  }
})
const submit = () => {
  if(typeof callbackFunction.value === 'function') {
    callbackFunction.value(multiSectionIds.value)
  }
  close()
}
defineExpose({
  open
})
</script>