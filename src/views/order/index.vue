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
          <el-input v-model="searchForm.no" placeholder="订单编号" clearable></el-input>
        </SearchItem>
        <template #show>
          <SearchItem label="收货人">
            <el-input v-model="searchForm.name" placeholder="收货人" clearable></el-input>
          </SearchItem>
          <SearchItem label="手机号">
            <el-input v-model="searchForm.phone" placeholder="手机号" clearable></el-input>
          </SearchItem>
          <SearchItem label="开始时间">
            <el-date-picker v-model="searchForm.starttime" type="date" placeholder="开始日期" style="width: 90%;"
              value-format="YYYY-MM-DD" />
          </SearchItem>
          <SearchItem label="结束时间">
            <el-date-picker v-model="searchForm.endtime" type="date" placeholder="结束日期" style="width: 90%;"
              value-format="YYYY-MM-DD" />
          </SearchItem>
        </template>
      </Search>
      <!-- 新增和刷新 -->
      <ListHeader data="refresh,download" @refresh="getData" @download="handleExportExcel">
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
        <el-table-column prop="title" label="商品" width="350">
          <template #default="{ row }">
            <div>
              <div class="flex text-sm">
                <div class="mr-5">
                  <p>订单号：</p>
                  <small>{{ row.no }}</small>
                </div>
                <div>
                  <p>下单时间：</p>
                  <small>{{ row.create_time }}</small>
                </div>
              </div>
              <div v-for="item in row.order_items" :key="item.id" class="flex items-center mt-2">
                <el-image class="mr-3" :src="item.goods_item?.cover || ''" fit="cover"
                  style="width: 30px; height: 30px;"></el-image>
                <h6 class="text-blue-500">{{ item.goods_item?.title || '商品已被删除' }}</h6>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="total_price" label="实付款" width="120" align="center" />
        <el-table-column prop="total_price" label="买家" width="120" align="center">
          <template #default="{ row }">
            <h6>{{ row.user?.username || row.user?.nickname }}</h6>
            <small>(用户ID：{{ row.user?.id }})</small>
          </template>
        </el-table-column>
        <el-table-column label="交易状态" align="center" width="180">
          <template #default="{ row }">
            <div>
              付款状态：
              <el-tag v-if="row.payment_method === 'wechat'" type="success" size="small">微信支付</el-tag>
              <el-tag v-else-if="row.payment_method === 'alipay'" type="primary" size="small">支付宝支付</el-tag>
              <el-tag v-else type="info" size="small">未支付</el-tag>
            </div>
            <div>
              发货状态：
              <el-tag :type="row.ship_data ? 'success' : 'info'" size="small"> {{ row.ship_data ? '已发货' : '未发货'
              }}</el-tag>
            </div>
            <div>
              收货状态：
              <el-tag :type="row.ship_status === 'received' ? 'success' : 'info'" size="small"> {{ row.ship_status ===
                'received' ? '已收货' : '未收货'
                }}</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="right">
          <template #default="{ row }">
            <el-button class="!px-1" type="primary" size="small" text @click="handleOrderInfo(row)">订单详情</el-button>
            <el-button v-if="searchForm.tab === 'noship'" class="!px-1" type="primary" size="small"
              text>订单发货</el-button>
            <el-button v-if="searchForm.tab === 'refunding'" class="!px-1" type="primary" size="small" text
              @click="handleRefund(row.id, 1)">同意退款</el-button>
            <el-button v-if="searchForm.tab === 'refunding'" class="!px-1" type="primary" size="small" text
              @click="handleRefund(row.id, 0)">拒绝退款</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="flex justify-center items-center">
        <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total"
          :page-size="limit" @current-change="getData" />
      </div>
    </el-card>

    <ExportExcel ref="exportExcelRef" :tabbars="tabbars"></ExportExcel>
    <OrderInfoDrawer ref="orderInfoDrawerRef"></OrderInfoDrawer>
  </div>
</template>

<script setup>
import OrderInfoDrawer from './components/OrderInfoDrawer.vue'
import ExportExcel from './components/ExportExcel.vue'
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import ListHeader from '@/components/ListHeader.vue'
import { computed, onMounted, ref } from 'vue'
import { toast, showModel, showPrompt } from '@/utils/message.js'
import { getOrderList, deleteOrder, refundOrder } from '@/api/order'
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
    key: 'nopay',
    name: '待支付'
  },
  {
    key: 'noship',
    name: '待发货'
  },
  {
    key: 'shiped',
    name: '待收货'
  },
  {
    key: 'received',
    name: '已收货'
  },
  {
    key: 'finish',
    name: '已完成'
  },
  {
    key: 'closed',
    name: '已关闭'
  },
  {
    key: 'refunding',
    name: '退款中'
  }
])

const exportExcelRef = ref(null)
// 导出订单数据为excel表格
const handleExportExcel = () => {
  exportExcelRef.value.open()
}
// 打开订单详情抽屉
const orderInfoDrawerRef = ref(null)
const handleOrderInfo = (row) => {
  row.order_items = row.order_items.map(o => {
    if (o.skus_type === 1 && o.goods_skus) {
      const s = []
      for (const key in o.goods_skus.skus) {
        s.push(o.goods_skus.skus[key].value)
      }
      o.sku = s.join(',')
    }
    return o
  })
  orderInfoDrawerRef.value.open(row)
}

// 同意或拒绝退款操作
const handleRefund = (id, agree) => {
  (agree ? showModel('是否要同意该订单退款?') : showPrompt('请输入拒绝的理由')).then(({ value }) => {
    const data = { agree }
    if (!agree) {
      data.disagree_reason = value
    }
    refundOrder(id, data).then(res => {
      getData()
      toast('操作成功')
    })
  })
}
</script>