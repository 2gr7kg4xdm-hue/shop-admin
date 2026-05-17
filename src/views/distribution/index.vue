<template>
  <div>
    <Panel></Panel>
    <el-card shadow="never" class="border-0">
      <!-- 搜索 -->
      <Search :model="searchForm" @search="getData" @reset="resetSearchForm">
        <SearchItem label="时间选择">
          <el-radio-group v-model="searchForm.type">
            <el-radio-button label="全部" value="all" />
            <el-radio-button label="今天" value="today" />
            <el-radio-button label="昨天" value="yesterday" />
            <el-radio-button label="最近7天" value="last7days" />
          </el-radio-group>
        </SearchItem>
        <template #show>
          <SearchItem label="开始时间">
            <el-date-picker v-model="searchForm.starttime" type="date" placeholder="开始日期" style="width: 90%;"
              value-format="YYYY-MM-DD" />
          </SearchItem>
          <SearchItem label="结束时间">
            <el-date-picker v-model="searchForm.endtime" type="date" placeholder="结束日期" style="width: 90%;"
              value-format="YYYY-MM-DD" />
          </SearchItem>
          <SearchItem label="关键词">
            <el-input v-model="searchForm.keyword" placeholder="请输入关键词" clearable></el-input>
          </SearchItem>
        </template>
      </Search>

      <!-- 表格 -->
      <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
        <el-table-column prop="id" label="ID" />
          <el-table-column label="头像" width="65">
            <template #default="{ row }">
              <el-avatar :size="40" :src="row.avatar">
              </el-avatar>
          </template>
          </el-table-column>
          
        <el-table-column label="用户信息" align="center" width="180">
          <template #default="{ row }">
            <div class="text-xs">
              <p>用户：{{ row.username }}</p>
              <p>昵称：{{ row.nickname }}</p>
              <p>姓名{{ row.user_info.name }}</p>
              <p>电话：{{ row.phone }}</p>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="share_order_num" label="推广用户数量" align="center" />
        <el-table-column prop="share_order_num" label="订单数量" align="center" />
        <el-table-column prop="order_price" label="订单金额" align="center" />
        <el-table-column prop="commission" label="账户佣金" align="center" />
        <el-table-column prop="cash_out_price" label="已提现金额" align="center" />
        <el-table-column prop="cash_out_time" label="提现次数" align="center" />
        <el-table-column prop="no_cash_out_price" label="未提现金额" align="center" />
        <el-table-column fixed="right" label="操作" width="180" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openDrawer(row.id, 'user')">推广人</el-button>
            <el-button type="primary" size="small" text @click="openDrawer(row.id, 'order')">推广订单</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="flex justify-center items-center">
        <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total"
          :page-size="limit" @current-change="getData" />
      </div>
    </el-card>
    <PromotionDrawer ref="promotionUserDrawerRef"></PromotionDrawer>
    <PromotionDrawer ref="promotionOrderDrawerRef" type="order"></PromotionDrawer>
  </div>
</template>

<script setup>
import PromotionDrawer from './components/PromotionDrawer.vue'
import Panel from './components/Panel.vue'
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getAgentList } from '@/api/distribution'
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
} = useInitTable({
  searchForm: {
    keyword: '',
    type: 'all',
    starttime: null,
    endtime: null,
  },
  getList: getAgentList,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list
  }
})
// 打开推广抽屉
const promotionUserDrawerRef = ref(null)
const promotionOrderDrawerRef = ref(null)
const openDrawer = (id, type) => {
  (type === 'user' ? promotionUserDrawerRef : promotionOrderDrawerRef).value.open(id)
}
</script>