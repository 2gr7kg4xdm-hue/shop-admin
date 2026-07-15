<template>
  <el-form-item v-loading="formLoading" label="商品规格">
    <el-card
v-for="(item, index) in sku_card_list" :key="item.id" v-loading="item.loading" shadow="never"
      class="w-full mb-3"
>
      <template #header>
        <div class="flex items-center">
          <el-input v-model="item.text" style="width: 200px;" @change="handleUpdateSkuCard(item)">
            <template #append>
              <el-icon class="cursor-pointer" @click="handleSetSku(item)">
                <more />
              </el-icon>
            </template>
          </el-input>
          <el-button
:disabled="index === 0" size="small" class="ml-auto"
            @click="handleSwapSkuCard('up', index)"
><el-icon>
              <Top />
            </el-icon></el-button>
          <el-button
:disabled="index === sku_card_list.length - 1" size="small"
            @click="handleSwapSkuCard('down', index)"
><el-icon>
              <Bottom />
            </el-icon></el-button>
          <el-popconfirm
title="你确定要删除该选项吗？" confirm-button-text="确认" cancel-button-text="取消"
            @confirm="handleDeleteSkuCard(item)"
>
            <template #reference>
              <el-button size="small">
                <el-icon>
                  <Delete />
                </el-icon>
              </el-button>
            </template>
          </el-popconfirm>
        </div>
      </template>
      <SKuCardItem :SkusCardIds="item.id" />
    </el-card>
    <el-button type="success" size="small" :loading="btnLoading" @click="addSkusCrad">添加规格</el-button>

  </el-form-item>
  <!-- 规格选择弹框 -->
  <ChooseSKu ref="chooseSKuRef" />
</template>

<script setup>
import ChooseSKu from '@/components/ChooseSKu.vue'
import SKuCardItem from './SKuCardItem.vue'
import { sku_card_list, btnLoading, addSkusCrad, handleUpdateSkuCard, handleDeleteSkuCard, handleSwapSkuCard, formLoading, handleselectGoodsSkuCard } from '@/composables/useSkus.js'
import { ref } from 'vue'

const chooseSKuRef = ref(null)
// 打开规格选择的弹框
const handleSetSku = (item) => {
  chooseSKuRef.value.open((value) => {
    handleselectGoodsSkuCard(item.id, {
        name: value.name,
        value: value.list
    })
  })
}
</script>

<style>
.el-card__header {
  @apply !p-2 bg-gray-50;
}
</style>