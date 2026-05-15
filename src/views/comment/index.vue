<template>

  <el-card shadow="never" class="border-0">
    <!-- 搜索 -->
    <Search :model="searchForm" @search="getData" @reset="resetSearchForm">
      <SearchItem label="关键词">
        <el-input v-model="searchForm.title" placeholder="要搜索的商品" clearable></el-input>
      </SearchItem>
    </Search>

    <!-- 表格 -->
    <el-table :data="tableData" row-key="id" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column type="expand">
        <template #default="{ row }">
          <div class="flex">
            <el-avatar style="margin-left: 100px;" :size="50" :src="row.user?.avatar" fit="cover"></el-avatar>
            <div class="ml-3 flex-1">
              <div class="flex items-center">
                <span class="mr-2">{{ row.user?.username || row.user?.nickname }}</span>
                <small class="text-gray-400">{{ row.create_time }}</small>
                <el-button v-if="!row.textareaEdit && !row.extra" class="ml-auto" size="small" @click="openTextarea(row)">回复</el-button>
              </div>
              <p>{{ row.review?.data }}</p>
              <el-image v-for="(item, index) in row.review.image" :key="index" :src="item" fit="fill" :lazy="true" class="w-[100px] py-2 rounded"></el-image>
              <div v-if="row.textareaEdit">
                <el-input v-model="textarea" placeholder="请输入评价内容" type="textarea" :rows="2"></el-input>
                <div class="mt-2">
                  <el-button type="primary" size="small" @click="review(row)">回复</el-button>
                  <el-button size="small" @click="row.textareaEdit = false">取消</el-button>
                </div>
              </div>
              <template v-for="(item, index) in row.extra" :key="index">
                <div v-if="!row.textareaEdit" class="mt-3 bg-gray-100 p-3 rounded">
                  <h6 class="flex font-bold">
                    客服
                    <el-button type="info" size="small" class="ml-auto" @click="openTextarea(row, item.data)">修改</el-button>
                  </h6>
                  <p>{{ item.data }}</p>
                </div>
              </template>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="ID" width="100" prop="id" />
      <el-table-column label="商品" width="300">
        <template #default="{ row }">
          <div class="flex">
            <el-image class="w-[50px] h-[50px] mr-3 rounded" :src="row.goods_item?.cover || ''" fit="cover" :lazy="true"></el-image>
            <p class="w-[150px]">{{ row.goods_item?.title || '商品已经删除' }}</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="评价信息" width="400" align="center">
        <template #default="{ row }" align="center">
          <p>用户：{{ row.user?.username || row.user?.nickname }}</p>
          <el-rate v-model="row.rating" disabled show-score text-color="#ff9900" />
        </template>
      </el-table-column>
      <el-table-column label="评价时间" align="center" width="300" prop="create_time" />
      <el-table-column label="是否显示" width="120">
        <template #default="{ row }">
          <el-switch :modelValue="row.status" :active-value="1" :inactive-value="0" :loading="row.statusLoading"
            :disabled="row.super === 1" @change="handleManagerStatus($event, row)">
          </el-switch>
        </template>
      </el-table-column>
    </el-table>
    <div class="flex justify-center items-center">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>
  </el-card>

</template>

<script setup>
import Search from '@/components/Search.vue'
import SearchItem from '@/components/SearchItem.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getCommentList, updateCommentStatus, reviewComment } from '@/api/comment'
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
  handleManagerStatus
} = useInitTable({
  searchForm: {
    title: ''
  },
  getList: getCommentList,
  updateStatus: updateCommentStatus,
  onGetListSuccess: (res) => {
    total.value = res.data.totalCount
    tableData.value = res.data.list.map(item => {
      item.statusLoading = false
      item.textareaEdit = false
      return item
    })
  }
})

// 回复内容
const textarea = ref('')
// 打开回复评价输入框
const openTextarea = (row, data = '') => {
  textarea.value = data || ''
  row.textareaEdit = true
}
// 回复
const review = async (row) => {
  if(textarea.value === '') {
    return toast('回复内容不能为空', 'error')
  }
  await reviewComment(row.id, textarea.value)
  toast('回复成功')
  row.textareaEdit = false
  getData()
}
</script>