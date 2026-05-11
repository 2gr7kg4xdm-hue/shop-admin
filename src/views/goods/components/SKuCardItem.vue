<template>
  <div v-for="ele in item.goodsSkusCardValue" :key="ele.id">
    {{ ele.value }}
  </div>
</template>

<script setup>
import { initSkusCardItem } from '@/composables/useSkus.js'
const props = defineProps({
  SkusCardIds: [String, Number]
})
const { item } = initSkusCardItem(props.SkusCardIds)
</script>