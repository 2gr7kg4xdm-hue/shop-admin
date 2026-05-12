<template>
  <el-form-item label="规格设置">
    <table>
      <thead>
        <tr>
          <th class="border" v-for="(item, index) in tableThs" :key="index" :colspan="item.colspan" :width="item.width" :rowspan="item.rowspan">
            {{ item.name }}
          </th>
        </tr>
        <tr>
          <th class="border" v-for="(item, index) in skusTable" :key="index">
            {{ item.name }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in sku_list" :key="item.id">
          <td width="100" class="border text-center" v-for="(ele, i) in item.skus" :key="ele.id">{{ ele.value }}</td>
          <td class="border">
            <el-input v-model="item.pprice" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.oprice" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.cprice" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.stock" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.volume" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.weight" size="small" type="number"></el-input>
          </td>
          <td class="border">
            <el-input v-model="item.code" size="small"></el-input>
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