<template>
  <el-dialog :model-value="visible" title="Müşteri listesini ekiple paylaş" width="560" @update:model-value="v => emit('update:visible', v)">
    <p>Seçtiğiniz ekipteki teknisyenler müşteri listesini programda görür ve müşterilere şifre yazmadan bağlanır.</p>
    <el-form label-position="top">
      <el-form-item label="Hangi ekipler görsün?">
        <el-select v-model="groupIds" multiple style="width: 100%">
          <el-option v-for="g in groups" :key="g.id" :label="g.name" :value="g.id"/>
        </el-select>
      </el-form-item>
      <el-form-item label="Ne yapabilsinler?">
        <el-radio-group v-model="rule">
          <el-radio :value="1">Sadece bağlansın</el-radio>
          <el-radio :value="2">Bağlansın, adları ve etiketleri de düzenlesin</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="emit('update:visible', false)">Vazgeç</el-button>
      <el-button type="primary" :disabled="!groupIds.length" :loading="saving" @click="submit">Paylaş</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { ElMessage } from 'element-plus'
  import { list as groupList } from '@/api/group'
  import { list as userList } from '@/api/user'
  import { create, list as ruleList } from '@/api/address_book_collection_rule'

  const props = defineProps({
    visible: Boolean,
    listId: Number,
    listUserId: Number,
    usernames: { type: Array, default: () => [] },
  })
  const emit = defineEmits(['update:visible', 'shared'])

  const groups = ref([])
  const groupIds = ref([])
  const rule = ref(1)
  const saving = ref(false)
  const TYPE_GROUP = 2

  watch(() => props.visible, async (v) => {
    if (!v) return
    const [g, u] = await Promise.all([
      groupList({ page_size: 9999 }).catch(_ => false),
      userList({ page_size: 9999 }).catch(_ => false),
    ])
    groups.value = g ? g.data.list : []
    const waiting = u ? u.data.list.filter(x => props.usernames.includes(x.username)) : []
    groupIds.value = [...new Set(waiting.map(x => x.group_id))]
  })

  const submit = async () => {
    saving.value = true
    const existing = await ruleList({ collection_id: props.listId, page_size: 9999 }).catch(_ => false)
    const has = id => existing && existing.data.list.some(r => r.type === TYPE_GROUP && r.to_id === id)
    let ok = !!existing
    for (const id of ok ? groupIds.value.filter(id => !has(id)) : []) {
      const res = await create({ user_id: props.listUserId, collection_id: props.listId, rule: rule.value, type: TYPE_GROUP, to_id: id }).catch(_ => false)
      ok = ok && !!res
    }
    saving.value = false
    if (ok) {
      ElMessage.success('Liste paylaşıldı. Teknisyenler programda listeyi yenileyince görür.')
      emit('update:visible', false)
    }
    emit('shared')
  }
</script>

<style scoped>
p {
  margin: 0 0 18px;
  line-height: 1.55;
}
</style>
