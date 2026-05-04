<template>
  <el-main class="image-main" v-loading="loading">
    <div class="top p-3">
      <el-row :gutter="10">
        <el-col :span="6" :offset="0" v-for="item in list" :key="item.id">
          <el-card shadow="hover" :body-style="{ padding: '0px' }">
            <el-image :src="item.url" fit="cover" class="w-full h-150px"></el-image>
            <div class="image-title">{{ item.name }}</div>
            <div class="flex justify-center items-center p-2">
              <el-button type="primary" size="small" text>重命名</el-button>
              <el-button type="primary" size="small" text>删除</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>

    </div>
    <div class="bottom">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>
  </el-main>
</template>

<script setup>
import { toast } from '@/utils/message.js'
import { ref } from 'vue'
import { getImageList } from '@/api/image.js'
// 分页
const currentPage = ref(1)
const total = ref(0)
const limit = ref(10)
const list = ref([])
const image_class_id = ref(0)
const loading = ref(false)
// 获取数据
const getData = async (page = null) => {
  // 切换页数
  if (typeof page === 'number') {
    currentPage.value = page
  }
  loading.value = true
  try {
    const res = await getImageList(image_class_id.value, currentPage.value)
    total.value = res.data.totalCount
    list.value = res.data.list
  } catch (err) {
    toast('获取分类数据失败')
  } finally {
    loading.value = false
  }
}

// 根据分类id来加载图片列表
const loadImageList = (id) => {
  currentPage.value = 1
  image_class_id.value = id
  getData()
}
defineExpose({
  loadImageList
})
</script>

<style scoped>
.image-main {
  position: relative;
}

.image-main .top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  overflow-y: auto;
}

.image-main .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
}
.image-main .top .el-card {
  position: relative;
}
.image-title {
  position: absolute;
  top: 122px;
  left: -1px;
  right: -1px;
  @apply text-sm truncate text-gray-100 bg-opacity-50 bg-gray-800 px-2 py-1;
}
</style>