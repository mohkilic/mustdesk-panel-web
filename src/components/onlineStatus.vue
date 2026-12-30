<template>
  <span class="online-status" :class="{ online }">
    <i class="dot"></i>{{ online ? 'Çevrim içi' : time ? timeAgo(time * 1000) : 'Hiç görülmedi' }}
  </span>
</template>

<script setup>
  import { computed } from 'vue'
  import { timeAgo } from '@/utils/time'

  const props = defineProps({ time: { type: Number, default: 0 } })
  // The panel stores a computer's report at most every 30 s.
  const online = computed(() => Date.now() / 1000 - props.time < 90)
</script>

<style scoped lang="scss">
.online-status {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  color: var(--el-text-color-secondary);

  .dot {
    width: 8px;
    height: 8px;
    margin-right: 8px;
    border-radius: 50%;
    background: var(--el-border-color-darker);
  }

  &.online {
    color: var(--md-online-text);

    .dot {
      background: #16a34a;
      box-shadow: 0 0 0 3px rgba(22, 163, 74, .18);
    }
  }
}
</style>
