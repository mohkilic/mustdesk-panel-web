<template>
  <button class="ex-icon" type="button" :title="setting.sideIsCollapse ? 'Menüyü aç' : 'Menüyü daralt'" @click="appStore.sideCollapse()">
    <el-icon :size="20">
      <el-icon-expand v-if="setting.sideIsCollapse"></el-icon-expand>
      <el-icon-fold v-else></el-icon-fold>
    </el-icon>
  </button>
  <el-input v-if="isAdmin" v-model="q" class="search" clearable placeholder="Müşteri ara: firma, bilgisayar adı ya da ID"
            @keyup.enter="search">
    <template #prefix><el-icon><el-icon-search/></el-icon></template>
  </el-input>
  <Setting></Setting>
</template>

<script setup>
  import { computed, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import Setting from '@/layout/components/setting/index.vue'
  import { useAppStore } from '@/store/app'
  import { useUserStore } from '@/store/user'

  const appStore = useAppStore()
  const setting = computed(() => appStore.setting)
  const isAdmin = computed(() => useUserStore().route_names.includes('*'))

  const router = useRouter()
  const q = ref('')
  const search = () => {
    router.push({ name: 'UserAddressBook', query: q.value ? { q: q.value.trim() } : {} })
  }
</script>

<style scoped lang="scss">
.ex-icon {
  display: flex;
  align-items: center;
  margin-right: 16px;
  padding: 6px;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--el-text-color-regular);
  cursor: pointer;

  &:hover {
    background: var(--el-fill-color-light);
  }
}

.search {
  max-width: 420px;
}
</style>
