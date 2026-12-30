<template>
  <el-config-provider :locale="appStore.setting.locale.value">
    <el-container>
      <el-aside :width="appStore.setting.sideIsCollapse ? '64px' : '256px'" class="app-left">
        <g-aside></g-aside>
      </el-aside>
      <el-container class="app-container">
        <el-header class="app-header">
          <g-header></g-header>
        </el-header>
        <el-main class="app-main">
          <div v-if="route.name !== 'Home'" class="page-head">
            <h1>{{ T(route.meta.title) }}</h1>
            <p>{{ menuInfo(route.meta.title) }}</p>
          </div>
          <router-view/>
        </el-main>
      </el-container>
    </el-container>
  </el-config-provider>
</template>

<script setup>
  import { useRoute } from 'vue-router'
  import { useAppStore } from '@/store/app'
  import GAside from '@/layout/components/aside.vue'
  import GHeader from '@/layout/components/header.vue'
  import { T } from '@/utils/i18n'
  import { menuInfo } from '@/utils/mustdesk_info'

  const appStore = useAppStore()
  const route = useRoute()
  if (window.innerWidth < 900) {
    appStore.setting.sideIsCollapse = true
  }
</script>

<style lang="scss" scoped>
.app-left {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  transition: width .2s;
}

.app-container {
  flex-direction: column;
  min-width: 0;
  min-height: 100vh;
  background: var(--md-page);
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  height: 64px;
  border-bottom: 1px solid var(--el-border-color-lighter);
  background: var(--el-bg-color);
}

.app-main {
  padding: 24px;
  overflow: visible;
}

.page-head {
  margin-bottom: 18px;

  h1 {
    margin: 0;
    font-size: 22px;
    font-weight: 650;
    color: var(--el-text-color-primary);
  }

  p {
    margin: 4px 0 0;
    font-size: 14px;
    color: var(--el-text-color-secondary);
  }
}
</style>
