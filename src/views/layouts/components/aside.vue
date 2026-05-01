<template>
  <div :style="{ width: appStore.asideWidth }" class="f-menu">
    <el-menu :collapse="isCollapse" :unique-opened="true" :collapse-transition="false" router :default-active="route.path" class="border-0">
      <template v-for="(item, index) in asideMenus" :key="index">
        <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.name">
          <template #title>
            <el-icon>
              <component :is="item.icon"></component>
            </el-icon>
            <span>{{ item.title }}</span>
          </template>
          <el-menu-item v-for="(item2, index2) in item.children" :index="item2.name">{{ item2.title }}</el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="item.name">
          <el-icon>
            <component :is="item.icon"></component>
          </el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>
<script setup>
import { useAppStore } from '@/store/app.js'
import { computed } from 'vue'
const appStore = useAppStore()
import { useRoute } from 'vue-router'
const route = useRoute()
// 侧边菜单
const asideMenus = [{
  name: "dashboard",
  title: "后台面板",
  icon: "Compass",
  children: [{
    name: "/",
    title: "主控台"
  }]
}, {
  name: "goods",
  title: "商品管理",
  icon: "Compass",
  children: [{
    name: "/goods/list",
    title: "商品管理"
  }, {
    name: "/category/list",
    title: "分类管理"
  }, {
    name: "/skus/list",
    title: "规格管理"
  }, {
    name: "/coupon/list",
    title: "优惠券管理"
  }]
},
{
  name: "user",
  icon: "Setting",
  title: "用户管理",
  children: [{
    name: "/user/list",
    title: "用户管理"
  }, {
    name: "/level/list",
    title: "会员等级"
  }]
},
{
  name: "order",
  icon: "Setting",
  title: "订单管理",
  children: [{
    name: "/order/list",
    title: "订单管理"
  }, {
    name: "/comment/list",
    title: "评价管理"
  }]
},
{
  name: "manager",
  icon: "Setting",
  title: "管理员管理",
  children: [{
    name: "/manager/list",
    title: "管理员管理"
  }, {
    name: "/role/list",
    title: "角色管理"
  }, {
    name: "/access/list",
    title: "权限管理"
  }]
},
{
  name: "setting",
  icon: "Setting",
  title: "系统设置",
  children: [{
    name: "/setting/base",
    title: "基础设置"
  }, {
    name: "/setting/buy",
    title: "支付设置"
  }, {
    name: "/setting/ship",
    title: "物流设置"
  }]
},
{
  name: "other",
  icon: "Setting",
  title: "其他模块",
  children: [{
    name: "/image/list",
    title: "图库管理"
  }, {
    name: "/notice/list",
    title: "公告管理"
  }]
},
]
// 是否折叠
const isCollapse = computed(() => !(appStore.asideWidth === '250px')) 
</script>
<style>
.f-menu {
  transition: all 0.3s;
  @apply bg-gray-50 fixed left-0 bottom-0 z-50;
  top: 64px;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow: 2px 0 8px 0 rgb(29 35 41 / 5%);
}
</style>