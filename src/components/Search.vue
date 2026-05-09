<template>
  <el-form :model="model" label-width="80px" size="small" class="mb-3">
    <el-row :gutter="20">
      <slot></slot>
      <template v-if="showSearch">
        <slot name="show"></slot>
      </template>
      <el-col :span="8" :offset="showSearch ? 0 : 8">
        <div class="flex items-center justify-end">
          <el-button type="primary" @click="$emit('search')">搜索</el-button>
          <el-button @click="$emit('reset')">重置</el-button>
          <el-button v-if="hasShowSearch" type="primary" @click="showSearch = !showSearch" text>
            <div>
              <span>{{ showSearch ? '收起' : '展开' }}</span>
              <el-icon v-if="showSearch">
                <ArrowUp />
              </el-icon>
              <el-icon v-else>
                <ArrowDown />
              </el-icon>
            </div>
          </el-button>
        </div>
      </el-col>
    </el-row>
  </el-form>
</template>

<script setup>
import { ref, useSlots } from 'vue'
defineProps({
  model: Object
})
defineEmits(['search', 'reset'])
// 展开和收起
const showSearch = ref(false)

const slots = useSlots()
console.log(slots)
// 声明高级搜索
const hasShowSearch = ref(!!slots.show)
</script>