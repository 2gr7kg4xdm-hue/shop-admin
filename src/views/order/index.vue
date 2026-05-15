<template>

  <div>
    <!-- 标签名称 -->
    <el-tabs v-model="searchForm.tab" @tab-change="getData">
      <el-tab-pane v-for="(item, index) in tabbars" :key="index" :label="item.name" :name="item.key"></el-tab-pane>
    </el-tabs>
    <el-card shadow="never" class="border-0">
      <!-- 搜索 -->
      <Search :model="searchForm" @search="getData" @reset="resetSearchForm">
        <SearchItem label="订单编号">
          <el-input v-model="searchForm.title" placeholder="订单编号" clearable></el-input>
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
      <ListHeader data="refresh" @refresh="getData">
        <el-popconfirm title="你确定要批量删除选中商品吗？" confirm-button-text="确认" cancel-button-text="取消"
          @confirm="handleMultiDelete">
          <template #reference>
            <el-button type="danger" size="small">批量删除</el-button>
          </template>
        </el-popconfirm>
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
              <el-button class="!px-1" type="primary" size="small" text>订单详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="flex justify-center items-center">
        <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total"
          :page-size="limit" @current-change="getData" />
      </div>
    </el-card>
  </div>

</template>

<script setup>
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import ListHeader from '@/components/ListHeader.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getOrderList, deleteOrder } from '@/api/order'
import { useInitTable } from '@/composables/useCommon'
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
  handleSectionChange,
  tableRef,
  handleMultiDelete,
  multiSectionIds
} = useInitTable({
  searchForm: {
    tab: 'all',
    no: '',
    starttime: '',
    endtime: '',
    name: '',
    phone: '',
  },
  getList: getOrderList,
  delete: deleteOrder,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list
  }
})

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
</script>