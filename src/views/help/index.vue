<template>
  <div class="help">
    <el-card v-if="isAdmin" shadow="never">
      <div class="guide" v-html="html"></div>
    </el-card>
    <el-card shadow="never">
      <h4>Neyi nerede bulurum?</h4>
      <div v-for="(g, i) in groups" :key="i">
        <h5 v-if="g.title">{{ g.title }}</h5>
        <router-link v-for="r in g.items.filter(r => r.name !== 'Help')" :key="r.name" :to="r.path">
          <el-icon :size="18"><component :is="`el-icon-${r.meta.icon}`"/></el-icon>
          <strong>{{ T(r.meta.title) }}</strong>
          <span>{{ menuInfo(r.meta.title) }}</span>
        </router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { marked } from 'marked'
  import { useAppStore } from '@/store/app'
  import { useUserStore } from '@/store/user'
  import { T } from '@/utils/i18n'
  import { menuGroups } from '@/utils/mustdesk_menu'
  import { menuInfo } from '@/utils/mustdesk_info'

  const isAdmin = useUserStore().route_names.includes('*')
  const groups = menuGroups(isAdmin)
  const html = computed(() => marked(useAppStore().setting.hello || ''))
</script>

<style scoped lang="scss">
.help {
  max-width: 900px;

  .el-card + .el-card {
    margin-top: 16px;
  }
}

h4, .guide :deep(h4) {
  margin: 0 0 10px;
  font-size: 16px;
}

.guide {
  line-height: 1.65;

  :deep(ol) {
    margin: 0 0 22px;
    padding-left: 22px;
  }

  :deep(ol:last-child) {
    margin-bottom: 0;
  }
}

h5 {
  margin: 18px 0 4px;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

a {
  display: grid;
  grid-template-columns: 30px 200px 1fr;
  align-items: center;
  padding: 9px 8px;
  border-radius: 8px;
  color: inherit;
  font-size: 14px;
  text-decoration: none;

  &:hover {
    background: var(--el-fill-color-light);
  }

  .el-icon {
    color: var(--el-color-primary);
  }

  span {
    color: var(--el-text-color-secondary);
  }
}

@media (max-width: 700px) {
  a {
    grid-template-columns: 30px 1fr;

    span {
      grid-column: 2;
    }
  }
}
</style>
