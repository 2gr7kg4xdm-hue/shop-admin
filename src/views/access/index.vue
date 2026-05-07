<template>
  <el-card shadow="never" class="border-0">
    <ListHeader @create="handleCreate" @refresh="getData"></ListHeader>
    <el-tree :data="tableData" :props="{ label: 'name', children: 'child' }" v-loading="loading" node-key="id"
      :default-expanded-keys="defaultExpandedkeys">
      <template #default="{ node, data }">
        <div class="content-tree-node">
          <div>
            <el-tag :type="data.menu ? undefined : 'info'" size="small">{{ data.menu ? '菜单' : '权限' }}</el-tag>
            <el-icon v-if="data.icon" class="mx-2" size="16">
              <component :is="data.icon"></component>
            </el-icon>
            <span>{{ data.name }}</span>
          </div>
          <div class="ml-auto">
            <el-switch :modelValue="data.status" :active-value="1" :inactive-value="0" @click.stop="() => { }" @change="handleManagerStatus($event, data)">
            </el-switch>
            <el-button text type="primary" size="small" @click.stop="handleEdit(data)">修改</el-button>
            <el-button text type="primary" size="small" @click.stop="handleAdd(data.id)">增加</el-button>
              <el-popconfirm title="你确定要删除该权限吗？" confirm-button-text="确认" cancel-button-text="取消"
                @confirm="handleDelete(data.id)">
                <template #reference>
                  <el-button type="primary" size="small" text @click.stop="() => {}">删除</el-button>
                </template>
              </el-popconfirm>
            </div>
          </div>
      </template>
    </el-tree>

    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
        <el-form-item label="上级菜单" prop="rule_id">
          <el-cascader v-model="form.rule_id" :options="options" placeholder="请选择上级菜单"
            :props="{ value: 'id', label: 'name', children: 'child', checkStrictly: true, emitPath: false }" />
        </el-form-item>
        <el-form-item label="菜单/规则" prop="menu">
          <el-radio-group v-model="form.menu">
            <el-radio :value="1" border>菜单</el-radio>
            <el-radio :value="0" border>规则</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="名称" prop="name" style="width: 50%;">
          <el-input v-model="form.name" placeholder="名称"></el-input>
        </el-form-item>
        <el-form-item label="菜单图标" prop="icon" v-if="form.menu === 1">
          <IconSelect v-model="form.icon"></IconSelect>
        </el-form-item>
        <el-form-item label="前端路由" prop="frontpath" v-if="form.menu === 1 && form.rule_id > 0">
          <el-input v-model="form.frontpath" placeholder="前端路由"></el-input>
        </el-form-item>
        <el-form-item label="后端规则" prop="condition" v-if="form.menu === 0">
          <el-input placeholder="后端规则" v-model="form.condition"></el-input>
        </el-form-item>
        <el-form-item label="请求方式" prop="method" v-if="form.menu === 0">
          <el-select v-model="form.method" placeholder="请选择请求方式" style="width: 240px">
            <el-option v-for="item in ['GET', 'POST', 'PUT', 'DELETE']" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="order">
          <el-input-number v-model="form.order" :min="0" :max="1000" />
        </el-form-item>
      </el-form>
    </FormDrawer>
  </el-card>
</template>

<script setup>
import IconSelect from '@/components/IconSelect.vue'
import FormDrawer from '@/components/FormDrawer.vue'
import ListHeader from '@/components/ListHeader.vue'
import { getRuleList, createRule, updateRule, updateRuleStatus, deleteRule } from '@/api/rule'
import { useInitTable, useInitForm } from '@/composables/useCommon.js'
import { ref } from 'vue'
const defaultExpandedkeys = ref([])
const options = ref([])
const {
  loading,
  tableData,
  getData,
  handleDelete,
  handleManagerStatus
} = useInitTable({
  getList: getRuleList,
  delete: deleteRule,
  updateStatus: updateRuleStatus,
  onGetListSuccess: (res) => {
    options.value = res.data.rules
    tableData.value = res.data.list
    defaultExpandedkeys.value = res.data.list.map(item => item.id)
  }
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
    rule_id: 0,
    menu: 0,
    name: '',
    condition: '',
    method: 'GET',
    status: 1,
    order: 50,
    icon: '',
    frontpath: ''
  },
  rules: {},
  update: updateRule,
  create: createRule,
  getData,
})
// 增加
const handleAdd = (id) => {
  handleCreate()
  form.value.rule_id = id
  form.value.status = 1
}
</script>

<style>
.content-tree-node {
  @apply flex flex-1 items-center;
  font-size: 14px;
  padding-right: 14px;
}

.el-tree-node__content {
  padding: 20px;
}
</style>