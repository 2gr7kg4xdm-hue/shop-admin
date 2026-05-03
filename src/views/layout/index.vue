<template>
  <div>
    <el-row :gutter="20" v-permission="['getStatistics1,GET']">
      <template v-if="panels.length === 0">
        <el-col :span="6" :offset="0" v-for="i in 4" :key="i">
          <el-skeleton style="width: 100%" animated loading>
            <template #template>
              <el-card shadow="hover">
                <template #header>
                  <div class="flex justify-between">
                    <el-skeleton-item variant="text" style="width: 50%" />
                    <el-skeleton-item variant="h3" style="width: 10%" />
                  </div>
                </template>
                <el-skeleton-item variant="p" style="width: 80%" />
                <!-- 分割线 -->
                <el-divider />
                <div class="flex justify-between text-gray-500">
                  <el-skeleton-item variant="text" style="width: 50%" />
                  <el-skeleton-item variant="text" style="width: 10%" />
                </div>
              </el-card>
            </template>
          </el-skeleton>
        </el-col>
      </template>

      <el-col :span="6" :offset="0" v-for="(item, index) in panels" :key="index">
        <el-card shadow="hover">
          <template #header>
            <div class="flex justify-between">
              <span class="text-sm">{{ item.title }}</span>
              <el-tag :type="item.unitColor || 'primary'">
                {{ item.unit }}
              </el-tag>
            </div>
          </template>
          <span class="text-3xl font-bold text-gray-500">
            <CountToValue :value="item.value"></CountToValue>
          </span>
          <!-- 分割线 -->
          <el-divider />
          <div class="flex justify-between text-gray-500">
            <span>{{ item.subTitle }}</span>
            <span>{{ item.subValue }}</span>
          </div>
        </el-card>

      </el-col>
    </el-row>
    <IndexNav></IndexNav>
    <el-row :gutter="20">
      <el-col :span="12" :offset="0" v-permission="['getStatistics3,GET']">
        <IndexChart></IndexChart>
      </el-col>
      <el-col :span="12" :offset="0" v-permission="['getStatistics2,GET']">
        <IndexCard title="店铺及商品提示" tip="店铺及商品提示" :datas="goods" class="mb-3"></IndexCard>
        <IndexCard title="交易提示" tip="需要立即处理的交易订单" :datas="order"></IndexCard>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import IndexCard from '@/components/IndexCard.vue'
import IndexNav from '@/components/IndexNav.vue'
import IndexChart from '@/components/IndexChart.vue'
import CountToValue from '@/components/CountToValue.vue'
import { getStatistics1, getStatistics2 } from '@/api/index.js'
import { onMounted, ref } from 'vue'
const panels = ref([])
onMounted(async () => {
  try {
    const res = await getStatistics1()
    panels.value = res.data.panels
  } catch (err) {
    console.log(err)
  }
})
const goods = ref([])
const order = ref([])
onMounted(async () => {
    const res = await getStatistics2()
    goods.value = res.data.goods
    order.value = res.data.order
})
</script>