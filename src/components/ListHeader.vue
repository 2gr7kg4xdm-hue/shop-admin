<!-- 新增和刷新组件 -->
<template>
  <div class="flex items-center justify-between mb-4">
    <div>
      <el-button v-if="btns.includes('create')" type="primary" size="small" @click="$emit('create')">新增</el-button>
      <el-popconfirm v-if="btns.includes('delete')" title="你确定要批量删除选中吗？" confirm-button-text="确认" cancel-button-text="取消" @confirm="$emit('delete')">
        <template #reference>
          <el-button type="danger" size="small">批量删除</el-button>
        </template>
      </el-popconfirm>
      <!-- 插槽  -->
      <slot></slot>
    </div>
    <el-tooltip v-if="btns.includes('refresh')"  effect="dark" content="刷新数据" placement="top">
      <el-button text @click="$emit('refresh')">
        <el-icon :size="20">
          <Refresh />
        </el-icon>
      </el-button>
    </el-tooltip>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: String,
    default: 'create,refresh'
  }
})
const btns = computed(() => props.data.split(','))
defineEmits(['create', 'refresh', 'delete'])
</script>