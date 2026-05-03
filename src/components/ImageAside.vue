<template>
  <el-aside class="image-aside" width="220px">
    <div class="top">
      <AsideList active>
        分页标题
      </AsideList>
      <AsideList>
        分页标题
      </AsideList>
    </div>
    <div class="bottom">
      分页区域
    </div>
  </el-aside>
</template>

<script setup>
import AsideList from './AsideList.vue'
</script>

<style scoped>
.image-aside {
  border-right: 1px solid #eeeeee;
  position: relative;
}

.image-aside .top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  overflow-y: auto;
}

.image-aside .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
}
</style>