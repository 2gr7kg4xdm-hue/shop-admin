import { ref, nextTick } from "vue"
import { createGoodsSkusCard, updateGoodsSkusCard, deleteGoodsSkusCard, sortGoodsSkusCard, createGoodsSkusCardValue, updateGoodsSkusCardValue, deleteGoodsSkusCardValue, selectAndSetGoodsSkuCard } from "@/api/goods"
import { arrayToUp, arrayToDown } from "@/utils/arrayUpOrDown"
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

// 添加规格选项
export const btnLoading = ref(false)
export const addSkusCrad = async () => {
  btnLoading.value = true
  try {
    const res = await createGoodsSkusCard({
      goods_id: goodsId.value,
      name: '规格选项',
      order: 50,
      type: 0
    })
    sku_card_list.value.push({
      ...res.data,
      text: res.data.name,
      loading: false,
      goodsSkusCardValue: []
    })
  } finally {
    btnLoading.value = false
  }
}
// 修改规格选项
export const handleUpdateSkuCard = async (item) => {
  item.loading = true
  try {
    await updateGoodsSkusCard(item.id, {
      goods_id: item.goods_id,
      name: item.text,
      order: item.order,
      type: 0
    })
    item.name = item.text
  } catch (error) {
    item.text = item.name
  } finally {
    item.loading = false
  }
}
// 删除规格选项
export const handleDeleteSkuCard = async (item) => {
  item.loading = true
  await deleteGoodsSkusCard(item.id)
  const index = sku_card_list.value.findIndex(ele => ele.id === item.id)
  if (index !== -1) {
    sku_card_list.value.splice(index, 1)
  }
}

// 选择规格和值
export async function handleselectGoodsSkuCard(id, value) {
  try {
    await selectAndSetGoodsSkuCard(id, value)
  } finally {

  }
}
// 排序规格选项
export const formLoading = ref(false)
export const handleSwapSkuCard = async (action, index) => {
  // 拷贝sku_card_list.value
  const objList = JSON.parse(JSON.stringify(sku_card_list.value))
  const func = action === 'up' ? arrayToUp : arrayToDown
  func(objList, index)
  const sortData = objList.map((ele, i) => {
    return {
      id: ele.id,
      order: i + 1
    }
  })
  formLoading.value = true
  try {
    await sortGoodsSkusCard({ sortdata: sortData })
    func(sku_card_list.value, index)
  } finally {
    formLoading.value = false
  }
}
// 初始化规格的值
export const initSkusCardItem = (id) => {
  const item = sku_card_list.value.find(item => item.id === id)
  const loading = ref(false)
  const inputValue = ref('')
  const inputVisible = ref(false)
  const InputRef = ref()

  const handleClose = async (tag) => {
    loading.value = true
    try {
      await deleteGoodsSkusCardValue(tag.id)
      const index = item.goodsSkusCardValue.find(ele => ele.id === tag.id)
      if(index !== -1) {
        item.goodsSkusCardValue.splice(index, 1)
      }
    } finally {
      loading.value = false
    }

  }

  const showInput = () => {
    inputVisible.value = true
    nextTick(() => {
      InputRef.value.input.focus()
    })
  }

  const handleInputConfirm = async () => {
    if (!inputValue.value) {
      inputVisible.value = false
      return
    }
    loading.value = true
    try {
      const res = await createGoodsSkusCardValue({
        goods_skus_card_id: id,
        name: item.name,
        order: 50,
        value: inputValue.value
      })
      item.goodsSkusCardValue.push({
        ...res.data,
        text: res.data.value
      })
    } finally {
      inputVisible.value = false
      inputValue.value = ''
      loading.value = false
    }
  }
// 修改规格选项的值
  const handleChange = async (value, tag) => {
    loading.value = true
    try {
      await updateGoodsSkusCardValue(tag.id, {
        goods_skus_card_id: id,
        name: item.name,
        order: tag.order,
        value: value
      })
      tag.value = value
    } catch {
      tag.text = tag.value
    } finally {
      loading.value = false
    }
  }
  return {
    item,
    inputValue,
    inputVisible,
    InputRef,
    loading,
    handleClose,
    showInput,
    handleInputConfirm,
    handleChange
  }
}