<template>
  <el-card shadow="never" class="border-0">
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <el-tree :data="tableData" :props="{ label: 'name', children: 'child' }" v-loading="loading" node-key="id">
      <template #default="{ node, data }">
        <div class="content-tree-node">
          <div>
            <el-icon v-if="data.icon" class="mx-2" size="16">
              <component :is="data.icon"></component>
            </el-icon>
            <span>{{ data.name }}</span>
          </div>
          <div class="ml-auto">
            <el-button text type="primary" size="small" @click="handleOpenDrawer(data)" :loading="data.goodsDrawerLoading">推荐产品</el-button>
            <el-switch :modelValue="data.status" :active-value="1" :inactive-value="0" @click.stop="() => { }"
              @change="handleManagerStatus($event, data)">
            </el-switch>
            <el-button text type="primary" size="small" @click.stop="handleEdit(data)">修改</el-button>
            <el-popconfirm title="你确定要删除该记录吗？" confirm-button-text="确认" cancel-button-text="取消"
              @confirm="handleDelete(data.id)">
              <template #reference>
                <el-button type="primary" size="small" text @click.stop="() => { }">删除</el-button>
              </template>
            </el-popconfirm>
          </div>
        </div>
      </template>
    </el-tree>

    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入分类名称"></el-input>
        </el-form-item>
      </el-form>
    </FormDrawer>

    <GoodsDrawer ref="goodsDrawerRef"></GoodsDrawer>
  </el-card>
</template>


<script setup>
import GoodsDrawer from './components/GoodsDrawer.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import ListHeader from '@/components/ListHeader.vue'
import { getCategoryList, createCategory, updateCategory, updateCategoryStatus, deleteCategory, getCategoryGoods } from '@/api/category'
import { useInitTable, useInitForm } from '@/composables/useCommon.js'
import { ref } from 'vue'
const defaultExpandedkeys = ref([])
const options = ref([])
const {
  loading,
  tableData,
  getData,
  handleDelete,
  handleManagerStatus
} = useInitTable({
  getList: getCategoryList,
  delete: deleteCategory,
  updateStatus: updateCategoryStatus,
  onGetListSuccess: (res) => {
    tableData.value = res.data.map(item => {
      item.goodsDrawerLoading = false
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
    name: ''
  },
  rules: {
    name: [{ required: true, message: '分类名称不能为空', trigger: 'blur' }],
  },
  update: updateCategory,
  create: createCategory,
  getData,
})
const goodsDrawerRef = ref(null)
const handleOpenDrawer = (data) => {
  goodsDrawerRef.value.open(data)
}
</script>

<style>
.content-tree-node {
  @apply flex flex-1 items-center;
  font-size: 14px;
  padding-right: 14px;
}

.el-tree-node__content {
  padding: 20px;
}
</style>