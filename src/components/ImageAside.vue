<template>
  <el-aside class="image-aside" width="220px">
    <div class="top" v-loading="loading">
      <AsideList v-for="item in list" :key="item.id" :active="activeId === item.id" @edit="handleEdit(item)" @delete="handleDelete(item.id)" @click="handleActiveId(item.id)">
        {{ item.name }}
      </AsideList>
    </div>
    <div class="bottom">
      <el-pagination background layout="prev, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>
  </el-aside>

  <FormDrawer :title="drawerTitle" ref="formDrawerRef" @submit="handleSubmit">
    <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false" size="default">
      <el-form-item label="分类名称" prop="name">
        <el-input v-model="form.name"></el-input>
      </el-form-item>
      <el-form-item label="排序" prop="order">
        <el-input-number v-model="form.order" :min="0" :max="1000" />
      </el-form-item>
    </el-form>
    
  </FormDrawer>
</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import { computed, onMounted, ref } from 'vue'
import { ElNotification } from 'element-plus'
import AsideList from './AsideList.vue'
import { getImageAsideClassList, createImageClass, updateImageClass, deleteImageClass } from '@/api/image_class.js'
import { toast } from '@/utils/message.js'
// 加载动画
const loading = ref(false)
const list = ref([])
const activeId = ref(0)
// 分页
const currentPage = ref(1)
const total = ref(0)
const limit = ref(10)
// 获取数据
const getData = async (page = null) => {
  // 切换页数
  if (typeof page === 'number') {
    currentPage.value = page
  }
  loading.value = true
  try {
    const res = await getImageAsideClassList(currentPage.value)
    total.value = res.data.totalCount
    list.value = res.data.list
    // 默认选中第一个有效分类（id > 0）
    const item = list.value.find(item => item.id > 0)
    if (item) {
      handleActiveId(item.id)
    }
  } catch (err) {
    ElNotification.error({ title: '错误', message: '获取分类数据失败' })
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())

const form = ref({
  name: '',
  order: 50
})
const rules = {
  name: [
    { required: true, message: '分类名称不能为空', trigger: 'blur' },
  ]
}
const formRef = ref(null)
const editId = ref(0)
const drawerTitle = computed(() => editId.value ? '修改' : '新增')

const handleSubmit =() => {
  formRef.value.validate(async (valid) => {
    if(!valid) return
    formDrawerRef.value.showLoading()
    try {
      await (editId.value ? updateImageClass(editId.value, form.value) : createImageClass(form.value))
      toast(drawerTitle.value + '成功')
      // 重新加载数据
      getData(editId.value ? currentPage.value : 1)
      // 关闭新增抽屉
      formDrawerRef.value.close()
    } finally {
      formDrawerRef.value.hideLoading()
    }
  })
}
// 新增图书
const formDrawerRef = ref(null)
const handleCreate = () => {
  editId.value = 0
  form.value.name = ''
  form.value.order = 50
  formDrawerRef.value.open()
}
// 修改
const handleEdit = (item) => {
  editId.value = item.id
  form.value.name = item.name
  form.value.order = item.order
  // 显示修改抽屉
  formDrawerRef.value.open()
}
// 删除
const handleDelete = async (id) => {
  try {
    await deleteImageClass(id)
    toast('删除成功')
    getData()
  } catch {
    toast('删除失败', error)
  }
}
// 点击的分类列表高亮
const emit = defineEmits(['change'])

const handleActiveId = (id) => {
  activeId.value = id
  emit('change', id)
}
defineExpose({
  handleCreate,
  handleActiveId
})
</script>

<style scoped>
.image-aside {
  border-right: 1px solid #eeeeee;
  position: relative;
}

.image-aside .top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  overflow-y: auto;
}

.image-aside .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  height: 50px;
}
</style>