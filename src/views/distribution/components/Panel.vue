<template>
  <el-row :gutter="20">
    <template v-if="loading">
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
            </el-card>
          </template>
        </el-skeleton>
      </el-col>
    </template>
    <el-col :span="6" :offset="0" v-for="(item, index) in list" :key="index">
      <el-card shadow="never">
        <div class="flex items-center">
          <el-icon class="mr-2 rounded-full" :size="20" :class="item.color" style="width: 40px; height: 40px;">
            <User class="text-white" v-if="index === 0" />
            <ShoppingCart class="text-white" v-if="index === 1" />
            <PriceTag class="text-white" v-if="index === 2" />
            <Timer class="text-white" v-if="index === 3" />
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
const loading = ref(false)
const list = ref([])
const getData = async () => {
  loading.value = true
  try {
    const res = await getAgentStatistics()
    console.log(res)
    list.value = res.data.panels
  } finally {
    loading.value = false
  }
}
onMounted(() => getData())
</script>