<template>
  <FormDrawer ref="formDrawerRef" title="设置商品规格" destroy-on-close @submit="submit" size="70%">
    <el-form :model="form">
      <el-form-item label="规格类型" prop="sku_type">
        <el-radio-group v-model="form.sku_type">
          <el-radio :value="0" border>单规格</el-radio>
          <el-radio :value="1" border>多规格</el-radio>
        </el-radio-group>
      </el-form-item>
      <template v-if="form.sku_type === 0">
        <el-form-item label="市场价格" prop="sku_value.oprice">
          <el-input v-model="form.sku_value.oprice" style="width: 35%;">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="销售价格" prop="sku_value.pprice">
          <el-input v-model="form.sku_value.pprice" style="width: 35%;">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="成本价格" prop="sku_value.cprice">
          <el-input v-model="form.sku_value.cprice" style="width: 35%;">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item label="商品重量" prop="sku_value.weight">
          <el-input v-model="form.sku_value.weight" style="width: 35%;">
            <template #append>公斤</template>
          </el-input>
        </el-form-item>
        <el-form-item label="商品体积" prop="sku_value.volume">
          <el-input v-model="form.sku_value.volume" style="width: 35%;">
            <template #append>立方米</template>
          </el-input>
        </el-form-item>
      </template>
      <template v-else>
        <SkuCard></SkuCard>
        <SkuTable></SkuTable>
      </template>
    </el-form>
  </FormDrawer>
</template>

<script setup>
import SkuTable from './SkuTable.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import { ref } from 'vue'
import { readGoods, updateGoodsSkus } from '@/api/goods'
import { toast } from "@/utils/message"
import SkuCard from './SkuCard.vue'
import { goodsId, ininSkuCardList } from '@/composables/useSkus.js'
import { initSkusTable } from '@/composables/useSkus.js'
const {
  sku_list
} = initSkusTable()
const form = ref({
  sku_type: 0,
  "sku_value": {
    "oprice": 0,
    "pprice": 0,
    "cprice": 0,
    "weight": 0,
    "volume": 0
  }
})
defineProps({
  limit: {
    type: Number,
    default: 1
  }
})
const formDrawerRef = ref(null)

// 打开设置商品详情抽屉
const open = async (row) => {
  row.skusLoading = true
  goodsId.value = row.id
  try {
    const res = await readGoods(goodsId.value)
    form.value.sku_type = res.data.sku_type
    form.value.sku_value = res.data.sku_value || {
      "oprice": 0,
      "pprice": 0,
      "cprice": 0,
      "weight": 0,
      "volume": 0
    },
      ininSkuCardList(res.data)
      formDrawerRef.value.open()
  } finally {
    row.skusLoading = false
  }
}

const emit = defineEmits(['reload'])
// 提交
const submit = async () => {
  formDrawerRef.value.showLoading()
  const data = {
    sku_type: form.value.sku_type,
    sku_value: form.value.sku_value
  }
  if(form.value.sku_type === 1) {
    data.goodsSkus = sku_list.value
  }
  try {
    await updateGoodsSkus(goodsId.value, data)
    toast('设置商品规格成功')
    formDrawerRef.value.close()
    emit('reload')
  } finally {
    formDrawerRef.value.hideLoading()
  }
}
defineExpose({
  open
})
</script>
