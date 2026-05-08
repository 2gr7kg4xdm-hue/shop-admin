<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增和刷新 -->
    <ListHeader data="create,delete,refresh" @create="handleCreate" @refresh="getData" @delete="handleMultiDelete"></ListHeader>
    <!-- 表格 -->
    <el-table @selection-change="handleSectionChange" ref="tableRef" :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column type="selection" width="55" />
      <el-table-column prop="name" label="规格名称" />
      <el-table-column prop="default" label="规格值" width="380" />
      <el-table-column prop="order" label="排序" width="380" />
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-switch :modelValue="row.status" :active-value="1" :inactive-value="0" :loading="row.statusLoading"
            :disabled="row.super === 1" @change="handleManagerStatus($event, row)">
          </el-switch>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="270" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
          <el-popconfirm title="你确定要删除该规格吗？" confirm-button-text="确认" cancel-button-text="取消"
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
    <FormDrawer destroyOnClose ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="规格名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入规格名称"></el-input>
        </el-form-item>
        <el-form-item label="排序" prop="order">
          <el-input-number v-model="form.order" :min="0" :max="1000" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0">
          </el-switch>
        </el-form-item>
        <el-form-item label="规格值" prop="default">
          <TagSkus v-model="form.default"></TagSkus>
        </el-form-item>
      </el-form>
    </FormDrawer>
  </el-card>

</template>

<script setup>
import TagSkus from '@/components/TagSkus.vue'
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getSkusList, createSkus, updateSkus, deleteSkus, updateSkusStatus } from '@/api/skus'
import { useInitTable, useInitForm } from '@/composables/useCommon'
const {
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete,
  handleManagerStatus
} = useInitTable({
  getList: getSkusList,
  delete: deleteSkus,
  updateStatus: updateSkusStatus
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
    name: '',
    default: '',
    status: 1,
    order: 50
  },
  rules: {
    name: [{ required: true, message: '规格名称不能为空', trigger: 'blur' }],
    desc: [{ required: true, message: '规格值不能为空', trigger: 'blur' }]
  },
  update: updateSkus,
  create: createSkus,
  getData,
})

// 选中的规格id
const multiSectionIds = ref([])
const handleSectionChange = (e) => {
  multiSectionIds.value = e.map(item => item.id)
}
const tableRef = ref(null)
// 批量删除
const handleMultiDelete = async () => {
  await deleteSkus(multiSectionIds.value)
  toast('删除成功')
  if(tableRef.value) {
    // 清空选中
    tableRef.value.clearSelection()
  }
  getData()
}
</script>