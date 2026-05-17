<template>
  <el-drawer :title="drawerTitle" v-model="drawerVisible" size="70%">
    <el-form :model="searchForm" size="small">
      <el-form-item label="时间选择">
        <el-radio-group v-model="searchForm.type">
          <el-radio-button label="全部" value="all" />
          <el-radio-button label="今天" value="today" />
          <el-radio-button label="昨天" value="yesterday" />
          <el-radio-button label="最近7天" value="last7days" />
        </el-radio-group>
      </el-form-item>
      <el-form-item label="开始时间">
        <el-date-picker v-model="searchForm.starttime" type="date" placeholder="开始日期" style="width: 90%;"
          value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="结束时间">
        <el-date-picker v-model="searchForm.endtime" type="date" placeholder="结束日期" style="width: 90%;"
          value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="关键词">
        <el-input v-model="searchForm.keyword" placeholder="请输入关键词" clearable style="width: 40%;"></el-input>
      </el-form-item>
      <el-form-item label="用户类型">
        <el-radio-group v-model="searchForm.level">
          <el-radio-button label="全部" :value="0" />
          <el-radio-button label="一级推广" :value="1" />
          <el-radio-button label="二级推广" :value="2" />
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="getData">搜索</el-button>
        <el-button @click="resetSearchForm">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <template v-if="props.type === 'user'">
        <el-table-column prop="id" label="ID" />
        <el-table-column label="头像" width="65">
          <template #default="{ row }">
            <el-avatar :size="40" :src="row.avatar">
            </el-avatar>
          </template>
        </el-table-column>
        <el-table-column label="用户信息" prop="username" align="center" />
        <el-table-column prop="share_order_num" label="推广数" align="center" />
        <el-table-column prop="share_order_num" label="推广订单数" align="center" />
        <el-table-column prop="create_time" label="绑定时间" align="center" />
      </template>
      <template v-else>
        <el-table-column prop="order.no" label="订单号" />
        <el-table-column label="昵称|电话|姓名" align="center">
          <template #default="{ row }">
            <div v-if="!row.order.user"></div>
            <div v-else>
              {{ row.order.user.username }}|{{ row.order.user.nickname }}|{{ row.order.user.phone }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="create_time" label="时间" />
        <el-table-column prop="commission" label="返佣金额" />
      </template>
    </el-table>

    <div class="flex justify-center items-center">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>
  </el-drawer>

</template>

<script setup>
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getAgentList, getAgentOrderList } from '@/api/distribution'
import { useInitTable } from '@/composables/useCommon'
import { type } from 'windicss/utils'
const props = defineProps({
  type: {
    type: String,
    default: 'user'
  }
})
const drawerTitle = computed(() => props.type === 'user' ? '推广人列表' : '推广订单列表')
const {
  searchForm,
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
} = useInitTable({
  searchForm: {
    keyword: null,
    type: 'all',
    starttime: null,
    endtime: null,
    level: 0,
    user_id: 0
  },
  getList: (() => props.type === 'user' ? getAgentList : getAgentOrderList)(),
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list
  }
})
// 重置按钮重置
const resetSearchForm = () => {
  searchForm.keyword = null
  searchForm.type = 'all'
  searchForm.starttime = null
  searchForm.endtime = null
  searchForm.level = 0
}
const drawerVisible = ref(false)
const open = (id) => {
  drawerVisible.value = true
  searchForm.user_id = id
  getData()
}
defineExpose({
  open
})
</script>