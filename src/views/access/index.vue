<template>
  <el-card shadow="never" class="border-0">
    <ListHeader @refresh="getData"></ListHeader>
    <el-tree :data="tableData" :props="{ label: 'name', children: 'child' }" v-loading="loading" node-key="id" :default-expanded-keys="defaultExpandedkeys" />
  </el-card>
</template>

<script setup>
import ListHeader from '@/components/ListHeader.vue'
import { getRuleList } from '@/api/rule'
import { useInitTable } from '@/composables/useCommon.js'
import { ref } from 'vue'
const defaultExpandedkeys = ref([])
const {
  loading,
  tableData,
  getData
} = useInitTable({
  getList: getRuleList,
  onGetListSuccess: (res) => {
    tableData.value = res.data.list
    defaultExpandedkeys.value = res.data.list.map(item => item.id)
  }
})
</script>