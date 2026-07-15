<template>
  <el-row :gutter="20">
    <template v-if="loading">
      <el-col v-for="i in 4" :key="i" :span="6" :offset="0">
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
            </el-card>
          </template>
        </el-skeleton>
      </el-col>
    </template>
    <el-col v-for="(item, index) in list" :key="index" :span="6" :offset="0">
      <el-card shadow="never">
        <div class="flex items-center">
          <el-icon class="mr-2 rounded-full" style="width: 40px; height: 40px;" :class="iconColors[index]" color="#fff">
            <component :is="iconMap[index]" />
          </el-icon>
          <div>
            <h6 class="text-lg font-bold">{{ item.value }}</h6>
            <small class="text-xs text-gray-400">{{ item.label }}</small>
          </div>
        </div>
      </el-card>
    </el-col>
  </el-row>

</template>

<script setup>
import { getAgentStatistics } from '@/api/distribution'
import { onMounted, ref } from 'vue'
import { User, ShoppingCart, PriceTag, Timer } from '@element-plus/icons-vue'

const loading = ref(false)
const list = ref([])

const iconColors = ['bg-indigo-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500']
const iconMap = [User, ShoppingCart, PriceTag, Timer]

const getData = async () => {
  loading.value = true
  try {
    const res = await getAgentStatistics()
    list.value = res.data.panels
  } catch (err) {
    console.error('获取分销统计数据失败:', err)
    list.value = []
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())
</script>