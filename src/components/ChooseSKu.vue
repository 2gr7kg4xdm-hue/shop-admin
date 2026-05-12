<template>
  <el-dialog
    title="规格选择"
    v-model="dialogVisible"
    width="80%"
    top="5vh"
    >
    <el-container style="height: 65vh;">
      <el-aside class="sku-aside" width="220px">
        <div class="top" v-loading="loading">
          {{ tableData }}
        </div>
        <div class="bottom">
          <el-pagination background layout="prev, next" :current-page="currentPage" :total="total" :page-size="limit"
            @current-change="getData" />
        </div>
      </el-aside>
      <el-main></el-main>
    </el-container>
    <template #footer>
    <span>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确认</el-button>
    </span>
    </template>
  </el-dialog>
  
</template>

<script setup>
import { ref } from 'vue'
import { getSkusList } from '@/api/skus.js'
import { useInitTable } from '@/composables/useCommon'
const {
  loading,
  currentPage,
  total,
  limit,
  getData,
  tableData
} = useInitTable({
  getList: getSkusList
})
const dialogVisible = ref(false)
// 打开修改规格的弹框的方法
const open = () => {
  getData(1)
  dialogVisible.value = true
}
// 提交
const submit = () => {

}
defineExpose({
  open
})
</script>

<style> 
.sku-aside {
  border-right: 1px solid #eeeeee;
  position: relative;
}

.sku-aside .top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  overflow-y: auto;
}

.sku-aside .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  height: 50px;
}
</style>