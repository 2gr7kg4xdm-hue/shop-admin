<template>
  <el-card class="mt-3" shadow="never" :body-style="{ padding: '20px' }">
    <!-- 卡片头部 -->
    <template #header>
      <div class="flex justify-between">
        <span class="text-sm">订单统计</span>
        <div>
          <el-check-tag style="margin-right: 8px;" @click="changeActive(item.type)" v-for="(item, index) in typeDataList" :key="index" :checked="activeValue === item.type">{{ item.text }}</el-check-tag>
        </div>
      </div>
    </template>
    <!-- 卡片主体(柱状图) -->
     <div ref="el" id="chart" style="width: 100%; height: 300px;"></div>
  </el-card>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as echarts from 'echarts'
import { getStatistics3 } from '@/api/index.js'
import { useResizeObserver } from '@vueuse/core'
const activeValue = ref('week')
const typeDataList = [
  {
    text: '近1个月',
    type: 'month'
  },
  {
    text: '近1周',
    type: 'week'
  },
  {
    text: '近24小时',
    type: 'hour'
  }
]
// 切换高亮
const changeActive = (type) => {
  activeValue.value = type
  // 切换高亮后重新调用获取数据的函数
  getData()
}
let myChart = null
onMounted(() => {
  var chartDom = document.getElementById('chart')
  if(chartDom) {
    myChart = echarts.init(chartDom)
    // 调用获取柱状图数据函数
    getData()
  }
})
// 在组件被销毁之前销毁图表
onBeforeUnmount(() => {
  if(myChart) {
    myChart.dispose()
  }
})
const getData = async () => {
  const option = {
    xAxis: {
      type: 'category',
      data: []
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [],
        type: 'bar'
      }
    ]
  }
  // 显示loading效果
  myChart.showLoading()
  const res = await getStatistics3(activeValue.value)
  option.xAxis.data = res.data.x
  option.series[0].data = res.data.y
  myChart.setOption(option)
  // 隐藏loading
  myChart.hideLoading()
}
// 等比例缩放
const el = ref(null)
useResizeObserver(el, (entries) => myChart.resize())
</script>