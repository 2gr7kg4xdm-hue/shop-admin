<template>
  
  <el-card shadow="never" class="border-0">
    <!-- 搜索 -->
     <el-form :model="searchForm" label-width="80px" size="small" class="mb-3">
      <el-row :gutter="20">
        <el-col :span="8" :offset="0">
          <el-form-item label="关键词">
            <el-input v-model="searchForm.keyword" placeholder="管理员昵称" clearable></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8" :offset="8">
          <div class="flex items-center justify-center">
            <el-button type="primary" @click="getData">搜索</el-button>
            <el-button @click="resetSearchForm">重置</el-button>
          </div>
        </el-col>
      </el-row>
     </el-form>
     
    <!-- 新增和刷新 -->
    <div class="flex items-center justify-between mb-4">
      <el-button type="primary" size="small" @click="handleCreate">新增</el-button>
      <el-tooltip effect="dark" content="刷新数据" placement="top">
        <el-button text @click="getData">
          <el-icon :size="20">
            <Refresh />
          </el-icon>
        </el-button>
      </el-tooltip>
    </div>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="title" label="管理员" width="280">
        <template #default="{ row }">
          <div class="flex items-center">
            <el-avatar :size="40" :src="row.avatar">
            </el-avatar>
            <div class="ml-3">
              <h6>{{ row.username }}</h6>
              <small>ID:{{ row.id }}</small>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="所属角色">
        <template #default="{ row }" align="center">
          <span>{{ row.role?.name || '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-switch :modelValue="row.status" :active-value="1" :inactive-value="0" :loading="row.statusLoading" :disabled="row.super ===1" @change="handleManagerStatus($event, row)">
          </el-switch>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" align="center">
        <template #default="scope">
          <div v-if="scope.row.super === 1">
            <small class="text-sm text-gray-500">暂无操作</small>
          </div>
          <div v-else>
            <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
            <el-popconfirm title="你确定要删除该管理员吗？" confirm-button-text="确认" cancel-button-text="取消"
              @confirm="handleDelete(scope.row.id)">
              <template #reference>
                <el-button type="primary" size="small" text>删除</el-button>
              </template>
            </el-popconfirm>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <div class="flex justify-center items-center">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>

    <!-- 新增表单抽屉 -->
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <ChooseImage v-model="form.avatar"></ChooseImage>
        </el-form-item>
        <el-form-item label="所属角色" prop="role_id">
          <el-select v-model="form.role_id" placeholder="请选择所属角色" clearable filterable>
            <el-option v-for="item in roles"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0">
          </el-switch>
          
        </el-form-item>
      </el-form>
    </FormDrawer>
  </el-card>

</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import ChooseImage from '@/components/ChooseImage.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getManagerList, updateManagerStatus, createManager, updateManager, deleteManager } from '@/api/manager'
// 搜索
const searchForm = ref({
  keyword: ''
})
// 重置
const resetSearchForm = () => {
  searchForm.value.keyword = ''
  getData()
}

const tableData = ref([])
// 加载动画
const loading = ref(false)
// 分页
const currentPage = ref(1)
const total = ref(0)
const limit = ref(10)
const roles = ref([])
// 获取数据
const getData = async (page = null) => {
  // 切换页数
  if (typeof page === 'number') {
    currentPage.value = page
  }
  loading.value = true
  try {
    const res = await getManagerList(currentPage.value, searchForm.value)
    total.value = res.data.totalCount
    roles.value = res.data.roles
    tableData.value = res.data.list.map(item => {
      item.statusLoading = false
      return item
    })
  } catch {
    toast('获取公告数据失败', 'error')
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())

// 重置表单
const resetForm = () => {
  if (formRef.value) formRef.value.clearValidate()
  form.value = {     
    username: '',
    password: '',
    role_id: null,
    status: 1,
    avatar: '' }
}
// 新增
const formDrawerRef = ref(null)
const formRef = ref(null)
const form = ref({
  username: '',
  password: '',
  role_id: null,
  status: 1,
  avatar: ''
})
const rules = {
  username: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
}
const handleCreate = () => {
  editId.value = 0
  formDrawerRef.value.open()
  resetForm()
}

const editId = ref(0)
const drawerTitle = computed(() => editId.value ? "修改" : '新增')
// 提交
const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return
    formDrawerRef.value.showLoading()
    try {
      await (editId.value ? updateManager(editId.value, form.value) : createManager(form.value))
      toast(drawerTitle.value + '管理员成功')
      getData(editId.value ? false : 1)
      formDrawerRef.value.close()
    } finally {
      formDrawerRef.value.hideLoading()
    }
  })
}
// 修改
const handleEdit = (row) => {
  formDrawerRef.value.open()
  editId.value = row.id
  resetForm()
  form.value.username = row.username
  form.value.password = row.password
  form.value.role_id = row.role_id
  form.value.status = row.status
  form.value.avatar = row.avatar
}
// 删除
const handleDelete = async (id) => {
  try {
    await deleteManager(id)
    toast('删除公告成功')
    getData(1)
  } catch {
    toast('删除公告失败', 'error')
  }
}

// 修改管理员状态
const handleManagerStatus = async (status, row) => {
  row.statusLoading = true
  try {
    await updateManagerStatus(row.id, status)
    toast('修改状态成功')
    row.status = status
  } finally {
    row.statusLoading = false
  }
}
</script>