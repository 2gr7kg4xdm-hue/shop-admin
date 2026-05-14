<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增和刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="name" label="角色名称" align="center" />
      <el-table-column align="center" prop="discount" label="折扣率" />
      <el-table-column prop="level" label="等级序号" align="center" />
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
          <el-popconfirm title="你确定要删除该会员吗？" confirm-button-text="确认" cancel-button-text="取消"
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
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="等级名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入等级名称"></el-input>
        </el-form-item>
        <el-form-item label="等级权重" prop="level">
          <el-input v-model="form.level" placeholder="请输入等级名称" style="width: 50%;"></el-input>
        </el-form-item>
        <el-form-item label="是否启用" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0">
          </el-switch>
        </el-form-item>
      </el-form>
      <el-form-item label="升级条件">
        <small class="text-xs mr-2">累计消费满</small>
        <el-input style="width: 60%;" v-model="form.max_price" type="number">
          <template #append>元</template>
        </el-input>
        <small class="text-gray-400 leading-4">设置会员等级所需要的累计消费必须大于等于0,单位：元</small>
        <small class="text-xs mr-2">累计次数满</small>
        <el-input style="width: 60%;" v-model="form.max_times" type="number">
          <template #append>元</template>
        </el-input>
        <small class="text-gray-400 leading-4">设置会员等级所需要的购买量必须大于等于0,单位：笔</small>
      </el-form-item>
      <el-form-item label="折扣率(%)" prop="discount">
        <el-input style="width: 60%;" v-model="form.discount">
          <template #append>%</template>
        </el-input>
        <small class="text-gray-400 leading-4">折扣率单位为百分比，如输入90，表示该会员等级的用户可以以商品原价的90%购买</small>
      </el-form-item>
    </FormDrawer>
  </el-card>

</template>

<script setup>
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getLevelList, createLevel, updateLevel, deleteLevel, updateLevelStatus } from '@/api/level'
import { useInitTable, useInitForm } from '@/composables/useCommon'
import { getRuleList } from '@/api/rule'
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
  getList: getLevelList,
  delete: deleteLevel,
  updateStatus: updateLevelStatus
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
    level: 100,
    status: 1,
    discount: 0,
    max_price: 0,
    max_times: 0
  },
  rules: {
    name: [{ required: true, message: '会员等级名称不能为空', trigger: 'blur' }],
  },
  update: updateLevel,
  create: createLevel,
  getData,
})
</script>