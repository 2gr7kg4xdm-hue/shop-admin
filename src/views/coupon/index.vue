<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增和刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="name" label="优惠券名称" width="380">
        <template #default="{ row }">
          <div class="border border-dashed px-4 py-2 rounded" :class="row.statusText === '领取中' ? 'active' : 'inactive'">
            <h5 class="text-sm font-bold">{{ row.name }}</h5>
            <small>{{ row.start_time }}~{{ row.end_time }}</small>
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
          <el-button v-if="scope.row.statusText === '未开始'" type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
          <el-popconfirm v-if="scope.row.statusText !== '领取中'" title="你确定要删除该优惠券吗？" confirm-button-text="确认" cancel-button-text="取消"
            @confirm="handleDelete(scope.row.id)">
            <template #reference>
              <el-button type="primary" size="small" text>删除</el-button>
            </template>
          </el-popconfirm>

          <el-popconfirm v-if="scope.row.statusText === '领取中'" title="你确定要让该优惠券失效吗？" confirm-button-text="失效" cancel-button-text="取消"
            @confirm="handleManagerStatus(0, scope.row)">
            <template #reference>
              <el-button type="danger" size="small">失效</el-button>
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
        <el-form-item label="优惠券名称" prop="name">
          <el-input v-model="form.name" placeholder="优惠券名称" style="width: 50%;"></el-input>
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio :value="0" size="large" border>满减</el-radio>
            <el-radio :value="1" size="large" border>折扣</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="面值" prop="value">
          <el-input v-model="form.value" type="number" style="width:80%;">
            <template #append>{{ form.type ? '折' : '元' }}</template>
          </el-input>
        </el-form-item>
        <el-form-item label="发行量" prop="total">
          <el-input-number v-model="form.total" :min="0" :max="1000"/>
        </el-form-item>
        <el-form-item label="最低使用价格" prop="min_price">
          <el-input v-model="form.min_price" type="number" style="width:80%;">
            <template #append=>元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="价格排序" prop="order">
          <el-input-number v-model="form.order" :min="0" :max="1000" />
        </el-form-item>
        <el-form-item label="活动时间" prop="min_price">
          <el-date-picker :editable="false" v-model="timeRange" value-format="YYYY-MM-DD HH:mm:ss" type="datetimerange" range-separator="~" start-placeholder="开始时间"
            end-placeholder="结束时间" />
        </el-form-item>
        <el-form-item label="描述" prop="desc">
          <el-input v-model="form.desc" type="textarea" placeholder="请输入描述" :rows="3"></el-input>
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
import { getCouponList, createCoupon, updateCoupon, deleteCoupon, updateCouponStatus } from '@/api/coupon'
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
  getList: getCouponList,
  delete: deleteCoupon,
  updateStatus: updateCouponStatus,
  onGetListSuccess: (res) => {
    tableData.value = res.data.list.map(item => {
      // 转换优惠券状态
      item.statusText = formatStatus(item)
      return item
    })
    total.value = res.data.totalCount
  },
  onUpdateStatusSuccess: () => getData()
})
// 获取优惠券状态
const formatStatus = (row) => {
  let s = '领取中'
  const start_time = (new Date(row.start_time)).getTime()
  const now_time = (new Date()).getTime()
  const end_time = (new Date(row.end_time)).getTime()
  if(end_time < now_time) {
    s = '已结束'
  } else if(start_time > now_time) {
    s = '未开始'
  } else if (row.status === 0) {
    s = '已失效'
  }
  return s
}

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
    value: 0,
    total: 100,
    min_price: 0,
    start_time: null,
    end_time: null,
    order: 50,
    desc: ''
  },
  rules: {
    title: [{ required: true, message: '优惠券不能为空', trigger: 'blur' }],
    desc: [{ required: true, message: '描述不能为空', trigger: 'blur' }]
  },
  update: updateCoupon,
  create: createCoupon,
  getData,
  beforeSubmit: (f) => {
    if(typeof f.start_time !== 'number') {
      f.start_time = (new Date(f.start_time)).getTime()
    }
    if(typeof f.end_time !== 'number') {
      f.end_time = (new Date(f.end_time)).getTime()
    }
    return f
  }
})

// 获取时间范围
const timeRange = computed({
  get() {
    return form.value.start_time && form.value.end_time ? [form.value.start_time, form.value.end_time] : []
  },
  set(val) {
    form.value.start_time = val[0]
    form.value.end_time = val[1]
  }
})
</script>

<style scoped>
.active {
  @apply border-rose-200 bg-rose-50 text-red-400;
}
.inactive {
  @apply border-gray-200 bg-gray-50 text-gray-400;
}
</style>