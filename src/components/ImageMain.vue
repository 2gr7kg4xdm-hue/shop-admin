<template>
  <el-main class="image-main" v-loading="loading">
    <div class="top p-3">
      <el-row :gutter="10">
        <el-col :span="6" :offset="0" v-for="item in list" :key="item.id">
          <el-card shadow="hover" :body-style="{ padding: '0px' }" :style="item.checked ? 'border: 1px solid #3b82f6;' : ''" class="m-2">
            <el-image :src="item.url" fit="cover" class="w-full h-150px" :preview-src-list="[item.url]"
              :initial-index="0"></el-image>
            <div class="image-title">{{ item.name }}</div>
            <div class="flex justify-center items-center p-2">
              <el-checkbox v-if="isVisibleCheckbox" v-model="item.checked" @change="handleImageChange(item)"></el-checkbox>
              
              <el-button type="primary" size="small" text @click="handleUpdateImage(item)">重命名</el-button>
              <el-popconfirm title="你确定要删除该图片吗？" confirm-button-text="确认" cancel-button-text="取消"
                @confirm="handleDeleteImage(item.id)">
                <template #reference>
                  <el-button type="primary" size="small" text>删除</el-button>
                </template>
              </el-popconfirm>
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
  <!-- 上传文件抽屉 -->
  <el-drawer v-model="drawer" title="上传图片">
    <UploadFile :data="{ image_class_id }" @success="handleUpdateSuccess"></UploadFile>
  </el-drawer>
</template>

<script setup>
import { toast, showPrompt } from '@/utils/message.js'
import { computed, ref } from 'vue'
import { getImageList, updateImage, delteImageList } from '@/api/image.js'
import UploadFile from '@/components/UploadFile.vue'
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
  if (image_class_id.value === 0) {
    loading.value = false
    return
  }
  loading.value = true
  try {
    const res = await getImageList(image_class_id.value, currentPage.value)
    total.value = res.data.totalCount
    list.value = res.data.list.map(item => {
      item.checked = false
      return item
    })
  } catch (err) {
    toast('获取分类数据失败', 'error')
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
// 重命名
const handleUpdateImage = async (item) => {
  const { value } = await showPrompt('重命名', item.name)
  await updateImage(item.id, value)
  toast('修改成功')
  getData()
}
// 删除图片
const handleDeleteImage = async (id) => {
  await delteImageList([id])
  toast('删除成功')
  getData()
}
// 上传图片
const drawer = ref(false)
const uploadImageFile = () => {
  if (image_class_id.value === 0) {
    toast('请先选择一个图片分类', 'error')
    return
  }
  drawer.value = true
}
// 上传成功
const handleUpdateSuccess = () => {
  getData(1)
  toast('上传成功')
  drawer.value = false
}
// 选择的图片
const checkedImage = computed(() => list.value.filter(item => item.checked))
const emit = defineEmits(['choose'])
const handleImageChange = (item) => {
  if(item.checked && checkedImage.value.length > props.limit) {
    item.checked = false
    toast(`最多只能选择${props.limit}张`, 'error')
  }
  emit('choose', checkedImage.value)
}
defineExpose({
  loadImageList,
  uploadImageFile
})
const props = defineProps({
  isVisibleCheckbox: {
    type: Boolean,
    default: false
  },
  limit: {
    type: Number,
    default: 1
  }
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