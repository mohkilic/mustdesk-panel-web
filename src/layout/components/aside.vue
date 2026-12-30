<template>
  <el-scrollbar class="scroll-sidebar" height="100vh">
    <router-link to="/" class="brand">
      <img :src="setting.logo" alt="">
      <div v-if="!setting.sideIsCollapse">
        <strong>{{ setting.title }}</strong>
        <small>Yönetim Paneli</small>
      </div>
    </router-link>
    <menus></menus>
  </el-scrollbar>
</template>

<script setup>
  import { computed } from 'vue'
  import Menus from '@/layout/components/menu/index.vue'
  import { useAppStore } from '@/store/app'

  const setting = computed(() => useAppStore().setting)
</script>

<style scoped lang="scss">
.scroll-sidebar {
  background: #0f1c36;
}

.brand {
  display: flex;
  align-items: center;
  height: 64px;
  padding: 0 16px;
  color: #fff;
  text-decoration: none;

  img {
    width: 34px;
    height: 34px;
  }

  div {
    margin-left: 12px;
    line-height: 1.25;
    white-space: nowrap;
  }

  strong {
    display: block;
    font-size: 16px;
  }

  small {
    color: #8fa3c4;
    font-size: 12px;
  }
}
</style>
