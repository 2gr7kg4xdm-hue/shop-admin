<template>
  <el-tag class="mr-2" v-for="tag in item.goodsSkusCardValue" :key="tag.id" closable :disable-transitions="false" @close="handleClose(tag)" effect="plain">
    {{ tag.value }}
  </el-tag>
  <el-input v-if="inputVisible" ref="InputRef" v-model="inputValue" class="w-20" size="small"
    @keyup.enter="handleInputConfirm" @blur="handleInputConfirm" />
  <el-button v-else class="button-new-tag" size="small" @click="showInput">
    + New Tag
  </el-button>
</template>

<script setup>
import { initSkusCardItem } from '@/composables/useSkus.js'
const props = defineProps({
  SkusCardIds: [String, Number]
})
const { 
  item,
  inputValue,
  inputVisible,
  InputRef,
  handleClose,
  showInput,
  handleInputConfirm
 } = initSkusCardItem(props.SkusCardIds)
</script>