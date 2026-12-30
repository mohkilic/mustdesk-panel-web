<template>
  <nav class="menu" :class="{ collapsed: isCollapse }">
    <section v-for="(group, i) in groups" :key="i">
      <button v-if="group.folded && !isCollapse" class="caption toggle" type="button" :aria-expanded="isOpen(group)" @click="opened = !isOpen(group)">
        {{ group.title }}
        <el-icon><el-icon-arrow-down v-if="isOpen(group)"/><el-icon-arrow-right v-else/></el-icon>
      </button>
      <div v-else-if="group.title" class="caption">{{ group.title }}</div>
      <template v-if="!group.folded || isCollapse || isOpen(group)">
        <router-link v-for="r in group.items" :key="r.name" :to="r.path" class="item" :class="{ active: r.name === activeName }"
                     :title="isCollapse ? T(r.meta.title) : menuInfo(r.meta.title)">
          <el-icon :size="18"><component :is="`el-icon-${r.meta.icon}`"></component></el-icon>
          <span>{{ T(r.meta.title) }}</span>
        </router-link>
      </template>
    </section>
  </nav>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAppStore } from '@/store/app'
  import { useUserStore } from '@/store/user'
  import { T } from '@/utils/i18n'
  import { menuGroups } from '@/utils/mustdesk_menu'
  import { menuInfo } from '@/utils/mustdesk_info'

  const route = useRoute()
  const isCollapse = computed(() => useAppStore().setting.sideIsCollapse)
  const groups = menuGroups(useUserStore().route_names.includes('*'))
  const activeName = computed(() => ['UserAdd', 'UserEdit'].includes(route.name) ? 'UserList' : route.name)

  const opened = ref(null)
  const isOpen = (group) => opened.value ?? group.items.some(r => r.name === activeName.value)
</script>

<style lang="scss" scoped>
.menu {
  padding: 4px 12px 24px;
}

.caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  box-sizing: border-box;
  padding: 18px 12px 6px;
  border: 0;
  background: none;
  color: #8fa3c4;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  text-align: left;

  &.toggle {
    cursor: pointer;

    &:hover {
      color: #fff;
    }
  }
}

.item {
  display: flex;
  align-items: center;
  height: 40px;
  margin: 2px 0;
  padding: 0 12px;
  border-radius: 8px;
  color: #cbd7ea;
  font-size: 14px;
  text-decoration: none;
  white-space: nowrap;

  span {
    margin-left: 12px;
  }

  &:hover {
    background: rgba(255, 255, 255, .07);
    color: #fff;
  }

  &.active {
    background: #2563eb;
    color: #fff;
    font-weight: 600;
  }

  &:focus-visible {
    outline: 2px solid #93c5fd;
    outline-offset: 1px;
  }
}

.collapsed {
  padding: 4px 10px;

  .caption {
    height: 1px;
    margin: 10px 0;
    padding: 0;
    overflow: hidden;
    background: rgba(255, 255, 255, .12);
    text-indent: -999px;
  }

  .item {
    justify-content: center;
    padding: 0;

    span {
      display: none;
    }
  }
}
</style>
