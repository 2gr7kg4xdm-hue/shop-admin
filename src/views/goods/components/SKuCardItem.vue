<template>
  <div v-loading="loading"> 
    <el-tag
v-for="tag in item.goodsSkusCardValue" :key="tag.id" class="mr-2" closable :disable-transitions="false"
      effect="plain" @close="handleClose(tag)"
>
      <el-input v-model="tag.text" class="ml-[-10px]" style="width: 80px; height: 25px;" placeholder="规格值" size="small" @change="handleChange($event, tag)" />
    </el-tag>
    <el-input
v-if="inputVisible" ref="InputRef" v-model="inputValue" style="width: 80px" size="small"
      @keyup.enter="handleInputConfirm" @blur="handleInputConfirm"
/>
    <el-button v-else class="button-new-tag" size="small" @click="showInput">
      + 添加规格选项值
    </el-button>
  </div>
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
  loading,
  handleClose,
  showInput,
  handleInputConfirm,
  handleChange
 } = initSkusCardItem(props.SkusCardIds)
</script>