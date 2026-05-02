<template>
  {{ startCount.toFixed(0) }}
</template>

<script setup>
import gsap from 'gsap'
import { ref, watch } from 'vue'
const startCount = ref(0)
const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
})
// 数字滚动动画效果函数
function AnimateToValue() {
  gsap.to(startCount, {
    // 动画时间
    duration: 0.5,
    // 要滚动到的值
    value: props.value
  })
}
// props.value变化就调用函数
watch(props, () => AnimateToValue(), {
  immediate: true
})
</script>