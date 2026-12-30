<template>
  <div>
    <el-checkbox-group v-model="allowed" :disabled="isAdmin">
      <el-checkbox v-for="p in permissions" :key="p.key" :value="p.key">{{ p.label }}</el-checkbox>
    </el-checkbox-group>
    <div class="tip">{{ isAdmin ? 'Yöneticilerde tüm yetkiler açıktır.' : 'İşaretli olmayan maddeler MustDesk-Teknik programında gri ve pasif görünür.' }}</div>
  </div>
</template>

<script setup>
  import { computed } from 'vue'

  // MustDesk: the panel stores the denied actions; the boxes show the allowed ones.
  const props = defineProps({ modelValue: String, isAdmin: Boolean })
  const emit = defineEmits(['update:modelValue'])

  const permissions = [
    { key: 'file', label: 'Dosya aktarımı' },
    { key: 'camera', label: 'Kamerayı görüntüle' },
    { key: 'terminal', label: 'Terminal' },
    { key: 'tunnel', label: 'TCP tünelleri ve RDP' },
    { key: 'restart', label: 'Uzaktaki cihazı yeniden başlat' },
    { key: 'block_input', label: 'Kullanıcı girişini engelle' },
  ]
  const defaultDenied = 'camera,terminal,tunnel'

  const allowed = computed({
    get () {
      const stored = props.modelValue ?? defaultDenied
      const denied = stored.split(',').map(s => s.trim())
      return permissions.map(p => p.key).filter(k => !denied.includes(k))
    },
    set (value) {
      emit('update:modelValue', permissions.map(p => p.key).filter(k => !value.includes(k)).join(','))
    },
  })
</script>

<style scoped>
.tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  line-height: 1.5;
}
</style>
