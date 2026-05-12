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
          <div class="sku-list" :class="{ 'active': activeId === item.id}" v-for="item in tableData" :key="item.id" @click="handleChangeActiveId(item.id)">
            {{ item.name }}
          </div>
        </div>
        <div class="bottom">
          <el-pagination background layout="prev, next" :current-page="currentPage" :total="total" :page-size="limit"
            @current-change="getData" />
        </div>
      </el-aside>
      <el-main>
        <el-checkbox-group v-model="form.list">
          <el-checkbox class="mb-2 p-3 rounded border-1" v-for="item in list" :key="item" :value="item">
            {{item}}
          </el-checkbox>
        </el-checkbox-group>
        
      </el-main>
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
  getList: getSkusList,
  onGetListSuccess:(res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list
    if(tableData.value.length > 0) {
      handleChangeActiveId(tableData.value[0].id)
    }
  }
})
const dialogVisible = ref(false)
const callbackFunction = ref(null)
// 打开修改规格的弹框的方法
const open = (callback = null) => {
  callbackFunction.value = callback
  getData(1)
  dialogVisible.value = true
}
// 激活的规格选项id
const activeId = ref(0)
// 规格选项的值的列表
const list = ref([])
const form = ref({
  name: '',
  list: []
})
const handleChangeActiveId = (id) => {
  activeId.value = id
  list.value = []
  form.value.list = []
  const item = tableData.value.find(ele => ele.id === id)
  if(item) {
    list.value = item.default.split(',')
    form.value.name = item.name
  }
}
// 提交
const submit = () => {
      if (typeof callbackFunction.value === 'function') {
        callbackFunction.value(form.value)
      }
      dialogVisible.value = false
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
.sku-list {
  border-bottom: 1px solid #f4f4f4;
  @apply p-3 text-sm text-gray-600 flex items-center cursor-pointer;
}
.sku-list:hover,
.sku-list.active {
  @apply bg-blue-50;
}
</style>