<template>

  <div>
    <!-- 标签名称 -->
    <el-tabs v-model="searchForm.tab" @tab-change="getData">
      <el-tab-pane v-for="(item, index) in tabbars" :key="index" :label="item.name" :name="item.key"></el-tab-pane>
    </el-tabs>
    <el-card shadow="never" class="border-0">
      <!-- 搜索 -->
      <el-form :model="searchForm" label-width="80px" size="small" class="mb-3">
        <el-row :gutter="20">
          <el-col :span="8" :offset="0">
            <el-form-item label="商品名称">
              <el-input v-model="searchForm.title" placeholder="商品名称" clearable></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="showSearch" :span="8" :offset="0">
            <el-form-item label="商品分类" prop="category_id">
              <el-select v-model="searchForm.category_id" placeholder="商品分类" clearable>
                <el-option v-for="item in categoryList"
                  :key="item.id"
                  :label="item.name"
                  :id="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" :offset="showSearch ? 0 : 8">
            <div class="flex items-center justify-end">
              <el-button type="primary" @click="getData">搜索</el-button>
              <el-button @click="resetSearchForm">重置</el-button>
              <el-button type="primary" @click="showSearch = !showSearch" text>
                <div>
                  <span>{{ showSearch ? '收起' : '展开' }}</span>
                  <el-icon v-if="showSearch">
                    <ArrowUp />
                  </el-icon>
                  <el-icon v-else>
                    <ArrowDown />
                  </el-icon>
                </div>
              </el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>

      <!-- 新增和刷新 -->
      <ListHeader data="create,refresh,delete" @create="handleCreate" @refresh="getData"></ListHeader>
      <!-- 表格 -->
      <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
        <el-table-column prop="title" label="商品" width="280">
          <template #default="{ row }">
          <div class="flex">
            <el-image class="mr-3" :src="row.cover" fit="cover" style="width: 50px; height: 50px;"></el-image>
            <div class="flex-1">
              <h5>{{ row.title }}</h5>
              <div>
                <span class="text-rose-500">￥{{ row.min_price }}</span>
                 <el-divider direction="vertical" />
                <span class="text-gray-500 text-xs">￥{{ row.min_oprice }}</span>
                <p class="text-gray-400 text-xs mb-1">分类：{{ row.category? row.category.name : '未分类' }}</p>
                <p class="text-gray-400 text-xs">创建时间：{{ row.category.create_time }}</p>
              </div>
            </div>
          </div>
        </template>
        </el-table-column>
        <el-table-column label="实际销量" width="70" align="center">
          <template #default="{ row }">
            <span>{{ row.sale_count }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品状态" align="center" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'">{{ row.status ? '上架' : '仓库' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="searchForm.tab !== 'delete'" label="审核状态" align="center" width="120">
          <template #default="{ row }">
            <div v-if="row.ischeck === 0" class="felx flex-col">
              <el-button type="success" size="small" plain>审核通过</el-button>
              <el-button class="!ml-0 mt-2" type="danger" size="small" plain>审核拒绝</el-button>
            </div>
            <span v-else>{{ row.ischeck = 1 ? '通过' : '拒绝' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总库存" width="70" align="center">
          <template #default="{ row }">
            <span>{{ row.stock }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center" class="flex justify-end">
          <template #default="scope">
            <div v-if="searchForm.tab !== 'delete'">
              <el-button class="!px-1" type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
              <el-button class="!px-1" type="primary" size="small" text>商品规格</el-button>
              <el-button class="!px-1" type="primary" size="small" text>设置轮播图</el-button>
              <el-button class="!px-1" type="primary" size="small" text>商品详情</el-button>
              <el-popconfirm title="你确定要删除该商品吗？" confirm-button-text="确认" cancel-button-text="取消"
                @confirm="handleDelete(scope.row.id)">
                <template #reference>
                  <el-button class="!px-1" type="primary" size="small" text>删除</el-button>
                </template>
              </el-popconfirm>
            </div>
            <span v-else>暂无操作</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="flex justify-center items-center">
        <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total"
          :page-size="limit" @current-change="getData" />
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
              <el-option v-for="item in roles" :key="item.id" :label="item.name" :value="item.id">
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
  </div>

</template>

<script setup>
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import ChooseImage from '@/components/ChooseImage.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getGoodsList, updateGoodsStatus, createGoods, updateGoods, deleteGoods } from '@/api/goods'
import { useInitTable, useInitForm } from '@/composables/useCommon'
import { getCategoryList } from '@/api/category'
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
    tab: 'all',
    title: '',
    category_id: null,
  },
  getList: getGoodsList,
  delete: deleteGoods,
  updateStatus: updateGoodsStatus,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    roles.value = res.data.roles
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
    role_id: null,
    status: 1,
    avatar: ''
  },
  rules: {
    username: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
    password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
  },
  update: updateGoods,
  create: createGoods,
  getData
})
const roles = ref([])

// 声明列表标签名称
const tabbars = ref([
  {
    key: 'all',
    name: '全部'
  },
  {
    key: 'checking',
    name: '审核中'
  },
  {
    key: 'saling',
    name: '出售中'
  },
  {
    key: 'off',
    name: '已下架'
  },
  {
    key: 'min_stock',
    name: '库存预警'
  },
  {
    key: 'delete',
    name: '回收站'
  },
])
// 获取商品分类数据
const categoryList = ref([])
const getCategory = async () => {
  const res = await getCategoryList()
  categoryList.value = res.data
}
onMounted(() => getCategory())

// 展开和收起
const showSearch = ref(false)
</script>