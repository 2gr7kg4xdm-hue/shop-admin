import { ref, nextTick, computed } from "vue"
import { createGoodsSkusCard, updateGoodsSkusCard, deleteGoodsSkusCard, sortGoodsSkusCard, createGoodsSkusCardValue, updateGoodsSkusCardValue, deleteGoodsSkusCardValue, selectAndSetGoodsSkuCard } from "@/api/goods"
import { arrayToUp, arrayToDown } from "@/utils/arrayUpOrDown"
import { cartesianProductOf } from "@/utils/skusort"
// 当前商品id
export const goodsId = ref(0)
// 规格选项列表
export const sku_card_list = ref([])

const sku_list = ref([])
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
  sku_list.value = data.goodsSkus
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
  getTableData()
}

// 选择规格和值
export async function handleselectGoodsSkuCard(id, value) {
  const item = sku_card_list.value.find(ele => ele.id === id)
  item.loading = true
  try {
    const res = await selectAndSetGoodsSkuCard(id, value)
    item.name = item.text = res.data.goods_skus_card.name
    item.goodsSkusCardValue = res.data.goods_skus_card_value.map(ele => {
      ele.text = ele.value || '属性值'
      return ele
    })
    getTableData()
  } finally {
    item.loading = false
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
    getTableData()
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
  // 删除规格的值
  const handleClose = async (tag) => {
    loading.value = true
    try {
      await deleteGoodsSkusCardValue(tag.id)
      const index = item.goodsSkusCardValue.findIndex(ele => ele.id === tag.id)
      if (index !== -1) {
        item.goodsSkusCardValue.splice(index, 1)
      }
      getTableData()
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
      getTableData()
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
      getTableData()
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
// 初始化表格
export const initSkusTable = () => {
  const skusTable = computed(() => sku_card_list.value.filter(item => item.goodsSkusCardValue.length > 0))
  // 初始化表格头
  const tableThs = computed(() => {
    const length = skusTable.value.length
    return [
      {
        name: '商品规格',
        colspan: length,
        width: '',
        rowspan: length > 0 ? 1 : 2
      },
      {
        name: '销售价',
        width: '100',
        rowspan: 2
      },
      {
        name: '市场价',
        width: '100',
        rowspan: 2
      },
      {
        name: '成本价',
        width: '100',
        rowspan: 2
      },
      {
        name: '库存',
        width: '100',
        rowspan: 2
      },
      {
        name: '体积',
        width: '100',
        rowspan: 2
      },
      {
        name: '重量',
        width: '100',
        rowspan: 2
      },
      {
        name: '编码',
        width: '100',
        rowspan: 2
      },
    ]
  })
  return {
    skusTable,
    tableThs,
    sku_list
  }
}
// 获取规格数据
const getTableData = () => {
  setTimeout(() => {
    if (sku_card_list.value.length === 0) return []

    const list = []
    sku_card_list.value.forEach(item => {
      if (item.goodsSkusCardValue && item.goodsSkusCardValue.length > 0) {
        list.push(item.goodsSkusCardValue)
      }
    })
    if (list.length === 0) {
      return []
    }

    // 调用sku排序算法
    const arr = cartesianProductOf(...list)

    // 获取之前的规格列表，将规格ID排序之后转化为字符串
    const beforeSkuList = JSON.parse(JSON.stringify(sku_list.value)).map(item => {
      if(!Array.isArray(item.skus)) {
        // 转为数组形式
        item.skus = Object.values(item.skus)
      }
      item.skusId = item.skus.sort((a, b) => a.id - b.id).map(v => v.id).join(',')
      return item
    })

    sku_list.value = []
    sku_list.value = arr.map(skus => {
      const o = getBeforeSkuItem(JSON.parse(JSON.stringify(skus)), beforeSkuList)
      return {
        code: o?.code || "",
        cprice: o?.cprice || "0.00",
        goods_id: goodsId.value,
        image: o?.image || "",
        oprice: o?.oprice || "0.00",
        pprice: o?.pprice || "0.00",
        skus,
        stock: o?.stock || 0,
        volume: o?.volume || 0,
        weight: o?.weight || 0,
      }
    })
  },200)
}

function getBeforeSkuItem(skus,beforeSkuList) {
  const skusId = skus.sort((a,b) => a.id - b.id).map(item => item.id).join(',')
  return beforeSkuList.find(item => {
    if(skus.length > item.skus.length) {
      return skusId.indexOf(item.skusId) !== -1
    }
    return item.skusId.indexOf(skusId) !== -1
  })
}