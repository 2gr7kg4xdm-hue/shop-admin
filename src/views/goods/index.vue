<template>

  <div>
    <!-- 标签名称 -->
    <el-tabs v-model="searchForm.tab" @tab-change="getData">
      <el-tab-pane v-for="(item, index) in tabbars" :key="index" :label="item.name" :name="item.key"></el-tab-pane>
    </el-tabs>
    <el-card shadow="never" class="border-0">
      <!-- 搜索 -->
      <Search :model="searchForm" @search="getData" @reset="resetSearchForm">
        <SearchItem label="商品名称">
          <el-input v-model="searchForm.title" placeholder="商品名称" clearable></el-input>
        </SearchItem>
        <template #show>
          <SearchItem label="商品分类">
            <el-select v-model="searchForm.category_id" placeholder="商品分类" clearable>
              <el-option v-for="item in categoryList" :key="item.id" :label="item.name" :value="item.id">
              </el-option>
            </el-select>
          </SearchItem>
        </template>
      </Search>
      <!-- 新增和刷新 -->
      <ListHeader @delete="handleMultiDelete" data="create,refresh" @create="handleCreate" @refresh="getData">
        <el-popconfirm title="你确定要批量删除选中商品吗？" confirm-button-text="确认" cancel-button-text="取消"
          @confirm="handleMultiDelete">
          <template #reference>
            <el-button type="danger" size="small" v-if="searchForm.tab !== 'delete'">批量删除</el-button>
          </template>
        </el-popconfirm>
        <el-button type="warning" size="small" v-if="searchForm.tab === 'delete'" @click="handleRestoreGoods">批量恢复</el-button>
        <el-popconfirm title="你确定要彻底删除选中商品吗？" confirm-button-text="确认" cancel-button-text="取消"
          @confirm="handleDestoryGoods">
          <template #reference>
            <el-button type="danger" size="small" v-if="searchForm.tab === 'delete'">彻底删除</el-button>
          </template>
        </el-popconfirm>
        <el-button size="small" v-if="searchForm.tab === 'all' || searchForm.tab === 'off'"
          @click="handleMultiUpdateStatus(1)">上架</el-button>
        <el-button size="small" v-if="searchForm.tab === 'all' || searchForm.tab === 'saling'"
          @click="handleMultiUpdateStatus(0)">下架</el-button>

      </ListHeader>
      <!-- 表格 -->
      <el-table @selection-change="handleSectionChange" ref="tableRef" :data="tableData" stripe style="width: 100%"
        class="mb-5" v-loading="loading">
        <el-table-column type="selection" width="55" />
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
                  <p class="text-gray-400 text-xs mb-1">分类：{{ row.category ? row.category.name : '未分类' }}</p>
                  <p class="text-gray-400 text-xs">创建时间：{{ row.category?.create_time }}</p>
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
              <el-button class="!px-1"
                :type="(scope.row.sku_type === 0 && !scope.row.sku_value) || (scope.row.sku_type === 1 && !scope.row.goods_skus.length) ? 'danger' : 'primary'"
                size="small" text @click="handleSetSkus(scope.row)" :loading="scope.row.skusLoading">商品规格</el-button>
              <el-button class="!px-1" :type="scope.row.goods_banner?.length === 0 ? 'danger' : 'primary'" size="small"
                text @click="handleSetBanners(scope.row)" :loading="scope.row.bannersLoading">设置轮播图</el-button>
              <el-button class="!px-1" :type="!scope.row.content ? 'danger' : 'primary'" size="small" text
                @click="handleSetContent(scope.row)" :loading="scope.row.contentLoading">商品详情</el-button>
              <el-popconfirm title="你确定要删除该商品吗？" confirm-button-text="确认" cancel-button-text="取消"
                @confirm="handleDelete([scope.row.id])">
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
          <el-form-item label="商品名称" prop="title">
            <el-input v-model="form.title" placeholder="请输入商品名称,不能超过60个字符"></el-input>
          </el-form-item>
          <el-form-item label="封面" prop="cover">
            <ChooseImage v-model="form.cover"></ChooseImage>
          </el-form-item>
          <el-form-item label="商品分类" prop="category_id">
            <el-select v-model="form.category_id" placeholder="请选择商品分类" clearable filterable>
              <el-option v-for="item in categoryList" :key="item.id" :label="item.name" :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="商品描述" prop="desc">
            <el-input v-model="form.desc" placeholder="选填，商品卖点简述"></el-input>
          </el-form-item>
          <el-form-item label="商品单位" prop="unit">
            <el-input v-model="form.unit" placeholder="请输入商品单位" style="width: 60%;"></el-input>
          </el-form-item>
          <el-form-item label="总库存" prop="stock">
            <el-input v-model="form.stock" style="width: 50%;">
              <template #append>件</template>
            </el-input>
          </el-form-item>
          <el-form-item label="库存预警" prop="min_stock">
            <el-input v-model="form.min_stock" style="width: 50%;">
              <template #append>件</template>
            </el-input>
          </el-form-item>
          <el-form-item label="最低销售价" prop="min_price">
            <el-input v-model="form.min_price" style="width: 50%;">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="最低原价" prop="min_oprice">
            <el-input v-model="form.min_oprice" style="width: 50%;">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="库存显示" prop="stock_display">
            <el-radio-group v-model="form.stock_display">
              <el-radio :value="1" border>是</el-radio>
              <el-radio :value="0" border>否</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="库存显示" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio :value="0" border>放入仓库</el-radio>
              <el-radio :value="1" border>立即上架</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </FormDrawer>
    </el-card>

    <Banners @reload="getData" ref="bannersDrawerRef"></Banners>
    <Content @reload="getData" ref="contentDrawerRef"></Content>
    <Skus @reload="getData" ref="skusDrawerRef"></Skus>
  </div>

</template>

<script setup>
import Skus from './components/Skus.vue'
import Content from './components/Content.vue'
import Banners from './components/Banners.vue'
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import ChooseImage from '@/components/ChooseImage.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getGoodsList, updateGoodsStatus, createGoods, updateGoods, deleteGoods, restoreGoods, destoryGoods } from '@/api/goods'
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
  handleMultiUpdateStatus,
  handleSectionChange,
  tableRef,
  handleMultiDelete,
  multiSectionIds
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
      item.bannersLoading = false
      item.contentLoading = false
      if (item.cover?.startsWith('blob:')) item.cover = null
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
    title: null,
    category_id: null,
    cover: null,
    desc: null,
    unit: '件',
    stock: 100,
    min_stock: 10,
    status: 1,
    stock_display: 1,
    min_price: 0,
    min_oprice: 0
  },
  rules: {
    title: [{ required: true, message: '商品名称不能为空', trigger: 'blur' }],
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
// 设置轮播图
const bannersDrawerRef = ref(null)
const handleSetBanners = (row) => {
  bannersDrawerRef.value.open(row)
}
// 设置商品详情
const contentDrawerRef = ref(null)
const handleSetContent = (row) => {
  contentDrawerRef.value.open(row)
}
// 更新商品规格
const skusDrawerRef = ref(null)
const handleSetSkus = (row) => {
  skusDrawerRef.value.open(row)
}
// 批量恢复商品
const handleRestoreGoods= async () => {
  restoryOrDestoryGoods(restoreGoods, '批量恢复')
}
// 彻底删除商品
const handleDestoryGoods = () => {
  restoryOrDestoryGoods(destoryGoods, '彻底删除')
}
async function restoryOrDestoryGoods(func, msg) {
  loading.value = true
  try {
    await func(multiSectionIds.value)
    toast(msg + '成功')
    if (tableRef.value) {
      // 清空选中
      tableRef.value.clearSelection()
    }
    getData()
  } finally {
    loading.value = false
  }
}
</script>