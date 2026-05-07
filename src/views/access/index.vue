<template>
  <el-card shadow="never" class="border-0">
    <ListHeader @refresh="getData"></ListHeader>
    <el-tree :data="tableData" :props="{ label: 'name', children: 'child' }" v-loading="loading" node-key="id" :default-expanded-keys="defaultExpandedkeys">
      <template #default="{ node, data }">
        <div class="content-tree-node">
          <div>
            <el-tag :type=" data.menu ? '' : 'info'" size="small">{{ data.menu ? '菜单' : '权限' }}</el-tag>
            <el-icon v-if="data.icon" class="mx-2" size="16">
              <component :is="data.icon"></component>
            </el-icon>
            <span>{{ data.name }}</span>
          </div>
          <div class="ml-auto">
            <el-switch :modelValue="data.status" :active-value="1" :inactive-value="0">
            </el-switch>
            <el-button text type="primary" size="small">修改</el-button>
            <el-button text type="primary" size="small">增加</el-button>
            <el-button text type="primary" size="small">删除</el-button>
          </div>
        </div>
      </template>
    </el-tree>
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

<style>
.content-tree-node {
  @apply flex flex-1 items-center;
  font-size: 14px;
  padding-right:  14px;
}
.el-tree-node__content {
  padding: 20px;
}
</style>