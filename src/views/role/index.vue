<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增和刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <!-- 表格 -->
    <el-table :data="tableData" stripe style="width: 100%" class="mb-5" v-loading="loading">
      <el-table-column prop="name" label="角色名称" />
      <el-table-column prop="desc" label="角色描述" width="380" />
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-switch :modelValue="row.status" :active-value="1" :inactive-value="0" :loading="row.statusLoading"
            :disabled="row.super === 1" @change="handleManagerStatus($event, row)">
          </el-switch>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="270" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" text @click="openSetRule(scope.row)">配置权限</el-button>
          <el-button type="primary" size="small" text @click="handleEdit(scope.row)">修改</el-button>
          <el-popconfirm title="你确定要删除该角色吗？" confirm-button-text="确认" cancel-button-text="取消"
            @confirm="handleDelete(scope.row.id)">
            <template #reference>
              <el-button type="primary" size="small" text>删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <div class="flex justify-center items-center">
      <el-pagination background layout="prev, pager, next" :current-page="currentPage" :total="total" :page-size="limit"
        @current-change="getData" />
    </div>

    <!-- 新增表单抽屉 -->
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入角色名称"></el-input>
        </el-form-item>
        <el-form-item label="角色描述" prop="desc">
          <el-input v-model="form.desc" type="textarea" placeholder="请输入角色描述" :rows="5"></el-input>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0">
          </el-switch>
        </el-form-item>
      </el-form>
    </FormDrawer>
    <!-- 配置权限树形控件 -->
    <FormDrawer ref="setRuleFormDrawerRef" title="配置权限" @submit="handleSetRuleSubmit">
      <el-tree-v2 ref="treeV2Ref" node-key="id" style="max-width: 600px" :data="ruleList" :props="{ label: 'name', children: 'child'}" show-checkbox :height="treeHeight" :default-expanded-keys="defaultExpandedKeys" @check="handleTreeCheck" :check-strictly="checkStrictly">
        <template #default="{ node, data }">
          <div>
            <el-tag :type="data.menu ? undefined : 'info'" size="small">
              {{ data.menu ? '菜单' : '权限' }}
            </el-tag>
            <span>{{ data.name }}</span>
          </div>
        </template>
      </el-tree-v2>
    </FormDrawer>
  </el-card>

</template>

<script setup>
import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import { computed, onMounted, ref } from 'vue'
import { toast } from '@/utils/message.js'
import { getRoleList, createRole, updateRole, deleteRole, updateRoleStatus, setRoleRules } from '@/api/role'
import { useInitTable, useInitForm } from '@/composables/useCommon'
import { getRuleList } from '@/api/rule'
const {
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete,
  handleManagerStatus
} = useInitTable({
  getList: getRoleList,
  delete: deleteRole,
  updateStatus: updateRoleStatus
})

const {
  formDrawerRef,
  formRef,
  form,
  rules,
  drawerTitle,
  handleCreate,
  handleSubmit,
  handleEdit,
} = useInitForm({
  form: {
    name: '',
    desc: '',
    status: 1
  },
  rules: {
    name: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }],
    desc: [{ required: true, message: '角色描述不能为空', trigger: 'blur' }]
  },
  update: updateRole,
  create: createRole,
  getData,
})

// 当前用户拥有的权限ID
const currentRulesIds = ref([])
const treeV2Ref = ref(null)
const ruleList = ref([])
const setRuleFormDrawerRef = ref(null)
const treeHeight = window.innerHeight - 180
const roleId = ref(0)
const defaultExpandedKeys = ref([])
const checkStrictly = ref(false)
const openSetRule = async (row) => {
  roleId.value = row.id
  checkStrictly.value = true
  const res = await getRuleList(1)
  defaultExpandedKeys.value = res.data.list.map(item => item.id)
  ruleList.value = res.data.list
  setRuleFormDrawerRef.value.open()
  // 获取当前用户拥有的权限ID
  currentRulesIds.value = row.rules.map(item => item.id)
  setTimeout(() => {
    treeV2Ref.value.setCheckedKeys(currentRulesIds.value)
    checkStrictly.value = false
  }, 150)
}
const handleSetRuleSubmit = async () => {
  setRuleFormDrawerRef.value.showLoading()
  try {
    await setRoleRules(roleId.value, currentRulesIds.value)
    toast('配置权限成功')
    setRuleFormDrawerRef.value.close()
    getData()
  } finally {
    setRuleFormDrawerRef.value.hideLoading()
  }
}

const handleTreeCheck = (...e) => {
  const { checkedKeys, halfCheckedKeys } = e[1]
  currentRulesIds.value = [...checkedKeys, ...halfCheckedKeys]
}
</script>