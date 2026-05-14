<template>

  <el-card shadow="never" class="border-0">
    <!-- 搜索 -->
    <Search :model="searchForm" @search="getData" @reset="resetSearchForm">
      <SearchItem label="关键词">
        <el-input v-model="searchForm.keyword" placeholder="手机号/邮箱/会员昵称" clearable></el-input>
      </SearchItem>
        <template #show>
          <SearchItem label="会员等级">
          <el-select v-model="searchForm.user_level_id" placeholder="请选择会员等级" clearable>
            <el-option v-for="item in userLevelList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </SearchItem>
        </template>
    </Search>

    <!-- 新增和刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="title" label="会员" width="280">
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
      <el-table-column label="会员等级" align="center">
        <template #default="{ row }" align="center">
          <span>{{ row.user_level?.name || '-'}}</span>
        </template>
      </el-table-column>
      <el-table-column label="登录注册" align="center" width="400">
        <template #default="{ row }" align="center">
          <p v-if="row.last_login_tim">最后登录：{{ row.last_login_time }}</p>
          <p>注册时间：{{ row.create_time }}</p>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-switch :modelValue="row.status" :active-value="1" :inactive-value="0" :loading="row.statusLoading"
            :disabled="row.super === 1" @change="handleManagerStatus($event, row)">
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
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称"></el-input>
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <ChooseImage v-model="form.avatar"></ChooseImage>
        </el-form-item>
        <el-form-item label="会员等级" prop="user_level_id">
          <el-select v-model="form.user_level_id" placeholder="请选择会员等级" clearable filterable>
            <el-option v-for="item in userLevelList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入手机号"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="emil">
          <el-input v-model="form.emil" placeholder="请输入邮箱"></el-input>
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
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import ChooseImage from '@/components/ChooseImage.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getUserList, updateUserStatus, createUser, updateUser, deleteUser } from '@/api/user'
import { useInitTable, useInitForm } from '@/composables/useCommon'
// 用户lever数据
const userLevelList = ref(0)
const {
  searchForm,
  resetSearchForm,
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete,
  handleManagerStatus
} = useInitTable({
  searchForm: {
    keyword: '',
    user_level_id: null
  },
  getList: getUserList,
  delete: deleteUser,
  updateStatus: updateUserStatus,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    userLevelList.value = res.data.user_level
    tableData.value = res.data.list.map(item => {
      item.statusLoading = false
      return item
    })
  }
})
const {
  formDrawerRef,
  formRef,
  form,
  rules,
  drawerTitle,
  handleCreate,
  handleSubmit,
  handleEdit,
} = useInitForm({
  form: {
    username: '',
    password: '',
    nickname: '',
    phone: '',
    email: '',
    user_level_id: null,
    status: 1,
    avatar: ''
  },
  rules: {
    username: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
    password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
  },
  update: updateUser,
  create: createUser,
  getData
})
</script>