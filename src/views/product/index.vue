<template>
  <div class="product-list-container">
    <!-- 搜索区域 -->
    <el-card shadow="never" class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="商品名称">
          <el-input v-model="searchForm.name" placeholder="请输入商品名称" clearable />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="searchForm.category" placeholder="请选择分类" clearable style="width: 140px">
            <el-option v-for="item in categories" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px">
            <el-option label="上架" :value="1" />
            <el-option label="下架" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">搜索</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 工具栏 -->
    <div class="toolbar">
      <el-button type="primary" @click="onAdd">
        添加商品
        <el-icon class="el-icon--right"><ArrowRight /></el-icon>
      </el-button>
    </div>

    <!-- 表格 -->
    <el-card shadow="never" class="table-card">
      <el-table :data="paginatedList" stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" align="center" />
        <el-table-column label="商品图片" width="120" align="center">
          <template #default>
            <div class="image-placeholder">
              <el-icon :size="20"><Picture /></el-icon>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" min-width="160" />
        <el-table-column prop="price" label="商品价格" width="120" align="center">
          <template #default="{ row }">
            <span>¥{{ row.price.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" align="center" />
        <el-table-column prop="category" label="分类" width="120" align="center" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template #default="{ row }">
            <el-button type="primary" text size="small" @click="onEdit(row)">
              <el-icon><Edit /></el-icon>
              <span>编辑</span>
            </el-button>
            <el-button type="danger" text size="small" @click="onDelete(row)">
              <el-icon><Delete /></el-icon>
              <span>删除</span>
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.current"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[5, 10, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { toast, showModel } from '@/utils/message'
import { ArrowRight, Picture, Edit, Delete } from '@element-plus/icons-vue'

const mockProducts = [
  { id: 1001, name: '智能蓝牙耳机 Pro', image: '', price: 299.00, stock: 256, category: '电子产品', status: 1, description: '高品质降噪蓝牙耳机' },
  { id: 1002, name: '纯棉休闲T恤', image: '', price: 89.00, stock: 1024, category: '服装', status: 1, description: '纯棉材质，透气舒适' },
  { id: 1003, name: '不锈钢保温杯', image: '', price: 59.00, stock: 512, category: '家居用品', status: 0, description: '24小时保温' },
  { id: 1004, name: '机械键盘 K8', image: '', price: 399.00, stock: 128, category: '电子产品', status: 1, description: '青轴机械键盘' },
  { id: 1005, name: '简约台灯', image: '', price: 129.00, stock: 320, category: '家居用品', status: 0, description: 'LED护眼台灯' },
  { id: 1006, name: '运动跑鞋', image: '', price: 459.00, stock: 200, category: '服装', status: 1, description: '轻便缓震跑鞋' },
  { id: 1007, name: '无线鼠标', image: '', price: 79.00, stock: 680, category: '电子产品', status: 1, description: '静音无线鼠标' },
  { id: 1008, name: '双肩背包', image: '', price: 199.00, stock: 150, category: '服装', status: 0, description: '大容量防水背包' },
]

const categories = ['电子产品', '服装', '家居用品']

const productList = ref([...mockProducts])

const searchForm = reactive({
  name: '',
  category: '',
  status: ''
})

const pagination = reactive({
  current: 1,
  pageSize: 10
})

const filteredList = computed(() => {
  return productList.value.filter(item => {
    const nameMatch = !searchForm.name || item.name.includes(searchForm.name)
    const categoryMatch = !searchForm.category || item.category === searchForm.category
    const statusMatch = searchForm.status === '' || searchForm.status === null || item.status === Number(searchForm.status)
    return nameMatch && categoryMatch && statusMatch
  })
})

const total = computed(() => filteredList.value.length)

const paginatedList = computed(() => {
  const start = (pagination.current - 1) * pagination.pageSize
  const end = start + pagination.pageSize
  return filteredList.value.slice(start, end)
})

const onSearch = () => {
  pagination.current = 1
  toast('搜索完成')
}

const onReset = () => {
  searchForm.name = ''
  searchForm.category = ''
  searchForm.status = ''
  pagination.current = 1
}

const onAdd = () => {
  toast('添加商品功能开发中')
}

const onEdit = (row) => {
  toast('编辑商品: ' + row.name)
}

const onDelete = (row) => {
  showModel('确定要删除商品"' + row.name + '"吗？').then(() => {
    toast('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.product-list-container {
  @apply flex flex-col gap-4;
}
.search-card :deep(.el-card__body) {
  @apply pb-0;
}
.toolbar {
  @apply flex justify-end;
}
.pagination-wrapper {
  @apply flex justify-center mt-4;
}
.image-placeholder {
  @apply w-[60px] h-[60px] bg-gray-100 flex items-center justify-center text-gray-400 rounded;
}
</style>
