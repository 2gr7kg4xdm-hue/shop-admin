<template>
  <el-card shadow="never" class="border-0">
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
      <el-table-column prop="title" label="公告标题" />
      <el-table-column prop="create_time" label="发布时间" width="380" />
      <el-table-column label="操作" width="180" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" text>修改</el-button>
          <el-popconfirm title="你确定要删除该公告吗？" confirm-button-text="确认" cancel-button-text="取消"
            @confirm="handleDelete(scope.row.id)">
            <template #reference>
              <el-button type="primary" size="small" text>删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <div class="flex justify-center items-center">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>

    <!-- 新增表单抽屉 -->
     <FormDrawer ref="formDrawerRef" title="新增" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="公告标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入公告标题"></el-input>
        </el-form-item>
        <el-form-item label="公告内容" prop="content">
          <el-input v-model="form.content" type="textarea" placeholder="请输入公告内容" :rows="5"></el-input>
        </el-form-item>
      </el-form>
     </FormDrawer>
  </el-card>

</template>

<script setup>
import FormDrawer from '@/components/FormDrawer.vue'
import { onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getNoticeList, createNotice } from '@/api/notice'
const tableData = ref([])
// 加载动画
const loading = ref(false)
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
    const res = await getNoticeList(currentPage.value)
    total.value = res.data.totalCount
    tableData.value = res.data.list
  } catch {
    toast('获取分类数据失败', 'error')
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())

// 新增
const formDrawerRef = ref(null)
const formRef = ref(null)
const form = ref({
  title: '',
  content: ''
})
const rules = {
  title: [{ required: true, message: '公告标题不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '公告内容不能为空', trigger: 'blur' }]
}
const handleCreate = () => {
  formDrawerRef.value.open()
}

// 提交
const handleSubmit = () => {
  formRef.value.validate( async (valid) => {
    if (!valid) return
    formDrawerRef.value.showLoading()
    try {
      await createNotice(form.value)
      toast('新增公告成功')
      getData(1)
      formDrawerRef.value.close()
    } finally {
      formDrawerRef.value.hideLoading()
    }
  })
}

// 删除
const handleDelete = () => {

}
</script>