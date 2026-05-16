<template>
  <el-drawer title="订单详情" v-model="drawerVisible" size="50%">
    <el-card shadow="never" class="text-sm">
      <template #header>
      <div class="p-5">
        <span class="font-bold">订单信息</span>
      </div>
      </template>
        <div style="padding: 18px 20px;">
          <span class="pr-3 w-[80px] h-[32px] inline-flex items-center">订单号</span>
          <span>{{ info.no }}</span>
        </div>
        <div style="padding: 18px 20px;">
          <span class="pr-3 w-[80px] h-[32px] inline-flex items-center">付款方式</span>
          <span>{{ info.payment_method }}</span>
        </div>
        <div style="padding: 18px 20px;">
          <span class="pr-3 w-[80px] h-[32px] inline-flex items-center">付款时间</span>
          <span>{{ info.paid_time }}</span>
        </div>
        <div style="padding: 18px 20px;">
          <span class="pr-3 w-[80px] h-[32px] inline-flex items-center">创建时间</span>
          <span>{{ info.create_time }}</span>
        </div>
    </el-card>
    <el-card shadow="never" class="my-2">
      <template #header>
      <div class="p-5">
        <span class="font-bold text-sm">商品信息</span>
      </div>
      </template>
        <div class="p-5">
          <div>
            <div v-for="item in info.order_items" :key="item.id" class="flex items-center mt-2">
              <el-image class="mr-3" :src="item.goods_item?.cover ?? ''" fit="cover"
                style="width: 60px; height: 60px;"></el-image>
              <div>
                <h6>{{ item.goods_item?.title ?? '商品已被删除' }}</h6>
                <p v-if="item.sku" class="mt-1">
                  <el-tag type="info" size="small">
                    {{ item.sku }}
                  </el-tag>
                </p>
                <span class="text-rose-600 mr-2">￥{{ item.price }}</span>
                <small class="text-xs text-gray-500">x{{ item.num }}</small>
              </div>
            </div>
          </div>
          <div class="mt-3">
            <span class="pr-3">成交价</span>
            <span class="text-rose-600">￥{{ info.total_price }}</span>
          </div>
        </div>
    </el-card>
    <el-card shadow="never" v-if="info.ship_data" class="text-sm mb-2">
      <template #header>
        <div class="p-5">
          <span class="font-bold text-sm">发货信息</span>
        </div>
      </template>
          <el-form label-width="80px">
            <el-form-item label="物流公司">
              {{ info.ship_data?.express_company }}
            </el-form-item>
          </el-form>
          <el-form label-width="80px">
            <el-form-item label="运单号">
              {{ info.ship_data?.express_no }}
              <el-button class="ml-5" type="primary" text size="small" @click="openShipInfo(info.id)" :loading="loading">查看物流</el-button>
            </el-form-item>
          </el-form>
          <el-form label-width="80px">
            <el-form-item label="发货时间">
              {{ ship_time }}
            </el-form-item>
          </el-form>

    </el-card>
    <el-card shadow="never" v-if="info.address" class="text-sm">
      <template #header>
        <div class="p-5">
          <span class="font-bold text-sm">收货信息</span>
        </div>
      </template>
      <el-form label-width="80px">
        <el-form-item label="收货人">
          {{ info.address?.name }}
        </el-form-item>
      </el-form>
      <el-form label-width="80px">
        <el-form-item label="联系方式">
          {{ info.address?.phone }}
        </el-form-item>
      </el-form>
      <el-form label-width="80px">
        <el-form-item label="收货地址">
          {{ info.address?.province + info.address?.city + info.address?.district + info.address?.address }}
        </el-form-item>
      </el-form>

    </el-card>
    <el-card shadow="never" v-if="info.refund_status !== 'pending'" class="text-sm">
      <template #header>
        <div class="p-5">
          <span class="font-bold text-sm">退款信息</span>
          <el-button text disabled class="float-right">{{ refund_status }}</el-button>
        </div>
      </template>
      <el-form label-width="80px">
        <el-form-item label="退款理由">
          {{ info.extra.refund_reason }}
        </el-form-item>
      </el-form>
    </el-card>
  </el-drawer>
  <!-- 物流信息抽屉 -->
  <ShipInfo ref="shipInfoRef"></ShipInfo>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useDateFormat } from '@vueuse/core'
import ShipInfo from './ShipInfo.vue'
const drawerVisible = ref(false)
const info = ref(null)
const open = (obj) => {
  info.value = obj
  drawerVisible.value = true
}
// 获取发货时间
const ship_time = computed(() => {
  if(info.value.ship_data) {
    const time = useDateFormat(info.value.ship_data.express_time * 1000, 'YYYY-MM-DD HH:mm:ss')
    return time.value
  }
  return ''
})
// 获取退货信息
const refund_status = computed(() => {
  const opt = {
    pending: '未退款',
    applied: '已申请，等待审核',
    processing: '退款中',
    success: '退款成功',
    failed: '退款失败',
  }
  return info.value.refund_status ? opt[info.value.refund_status] : ''
})
// 打开物流信息抽屉
const shipInfoRef = ref(null)
const loading = ref(false)
const openShipInfo = (id) => {
  loading.value = true
  shipInfoRef.value.open(id).finally(() => loading.value = false)
}
const close = () => drawerVisible.value = false
defineExpose({
  open
})
</script>