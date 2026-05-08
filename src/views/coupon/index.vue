<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增和刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="name" label="优惠券名称" width="380">
        <template #default="{ row }">
          <div class="border border-dashed px-4 py-2">
            <h5>{{ row.name }}</h5>
            <span>{{ row.start_time }}~{{ row.end_time }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="statusText" label="状态">
      </el-table-column>
      <el-table-column label="优惠">
        <template #default="{ row }">
          {{ row.type ? '折扣' : '满减' }} {{ row.type ? `${row.value}折` :  `￥${row.value}` }}
        </template>
      </el-table-column>
      <el-table-column prop="total" label="发放数量"/>
      <el-table-column prop="used" label="已使用"/>
      <el-table-column label="操作" width="180" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
          <el-popconfirm title="你确定要删除该优惠券吗？" confirm-button-text="确认" cancel-button-text="取消"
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
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getCouponList, createCoupon, updateCoupon, deleteCoupon } from '@/api/coupon'
import { useInitTable, useInitForm } from '@/composables/useCommon'
const {
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete
} = useInitTable({
  getList: getCouponList,
  delete: deleteCoupon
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
    type: 0,
    value: 20,
    total: 100,
    min_price: 100,
    start_time: 1654949675,
    end_time: 1664949675,
    order: 50,
    desc: ''
  },
  rules: {
    title: [{ required: true, message: '优惠券不能为空', trigger: 'blur' }],
    content: [{ required: true, message: '描述不能为空', trigger: 'blur' }]
  },
  update: updateCoupon,
  create: createCoupon,
  getData,
})

</script>