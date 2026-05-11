import { ref } from "vue"

// 当前商品id
export const goodsId = ref(0)
// 规格选项列表
export const sku_card_list = ref([])

// 初始化规格选项列表
export const ininSkuCardList = (data) => {
  sku_card_list.value = data.goodsSkusCard.map(item => {
    item.text = item.name
    item.loading = false
    item.goodsSkusCardValue.map(v => {
      v.text = v.value || '属性值'
      return v
    })
    return item
  })
}
// 初始化规格的值
export const initSkusCardItem = (id) => {
  const item = sku_card_list.value.find(item => item.id === id)
  return {
    item
  }
}