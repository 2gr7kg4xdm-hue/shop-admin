<template>
  <el-form-item label="规格设置">
    <table>
      <thead>
        <tr>
          <th v-for="(item, index) in tableThs" :key="index" class="border" :colspan="item.colspan" :width="item.width" :rowspan="item.rowspan">
            {{ item.name }}
          </th>
        </tr>
        <tr>
          <th v-for="(item, index) in skusTable" :key="index" class="border">
            {{ item.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in sku_list" :key="item.id">
          <td v-for="ele in item.skus" :key="ele.id" width="100" class="border text-center">{{ ele.value }}</td>
          <td class="border">
            <el-input v-model="item.pprice" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.oprice" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.cprice" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.stock" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.volume" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.weight" size="small" type="number" />
          </td>
          <td class="border">
            <el-input v-model="item.code" size="small" />
          </td>
        </tr>
      </tbody>
    </table>
  </el-form-item>
</template>

<script setup>
import { initSkusTable } from '@/composables/useSkus'
const {
  skusTable,
  tableThs,
  sku_list
} = initSkusTable()
</script>