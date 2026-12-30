<template>
  <div>
    <el-card class="list-query" shadow="hover">
      <el-form inline label-width="80px">
        <el-form-item :label="T('Peer')">
          <el-input v-model="listQuery.peer_id" clearable placeholder="Müşteri adı ya da ID"></el-input>
        </el-form-item>
        <el-form-item :label="T('FromPeer')">
          <el-input v-model="listQuery.from_peer" clearable></el-input>
        </el-form-item>
        <el-form-item>
          <el-button icon="el-icon-search" @click="handlerQuery">{{ T('Filter') }}</el-button>
          <el-button type="danger" plain icon="el-icon-delete" @click="toBatchDelete">{{ T('BatchDelete') }}</el-button>
          <el-button icon="el-icon-download" @click="toExport">{{ T('Export') }}</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="list-body" shadow="hover">
      <el-table :data="listRes.list" v-loading="listRes.loading" border @selection-change="handleSelectionChange">
        <el-table-column type="selection" align="center" width="50"/>
        <el-table-column :label="T('Peer')" align="center" min-width="200">
          <template #default="{row}">
            <strong>{{ row.alias || row.peer_id }}</strong>
            <div v-if="row.alias" class="sub">{{ row.peer_id }}</div>
          </template>
        </el-table-column>
        <el-table-column :label="T('FromName')" align="center" min-width="150">
          <template #default="{row}">
            {{ row.from_name || '-' }}
            <div class="sub">{{ row.from_peer }}</div>
          </template>
        </el-table-column>
        <el-table-column :label="T('Ip')" prop="ip" align="center" width="120"/>
        <el-table-column prop="type" :label="T('Type')" align="center" width="140">
          <template #default="{row}">
            <el-tag v-if="row.type === 1" type="warning">{{ T('File') }}</el-tag>
            <el-tag v-else>{{ T('Common') }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" :label="T('CreatedAt')" align="center" width="180"/>
        <el-table-column :label="T('CloseTime')" prop="close_time" align="center" width="180"/>
        <el-table-column label="Not" min-width="200">
          <template #default="{row}">
            <span class="note">{{ row.note || '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="T('Actions')" align="center" width="90">
          <template #default="{row}">
            <el-button type="danger" @click="del(row)">{{ T('Delete') }}</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-card class="list-page" shadow="hover">
      <el-pagination background
                     layout="prev, pager, next, sizes, jumper"
                     :page-sizes="[10,20,50,100]"
                     v-model:page-size="listQuery.page_size"
                     v-model:current-page="listQuery.page"
                     :total="listRes.total">
      </el-pagination>
    </el-card>
  </div>
</template>

<script setup>
  import { onActivated, onMounted, ref, watch } from 'vue'
  import { useRepositories } from '@/views/audit/reponsitories'
  import { T } from '@/utils/i18n'

  const {
    listRes,
    listQuery,
    getList,
    handlerQuery,
    del,
    batchdel,
    toExport,
  } = useRepositories()

  onMounted(getList)
  onActivated(getList)

  watch(() => listQuery.page, getList)

  watch(() => listQuery.page_size, handlerQuery)
  const multipleSelection = ref([])
  const handleSelectionChange = (val) => {
    multipleSelection.value = val
  }
  const toBatchDelete = () => {
    if (multipleSelection.value.length === 0) {
      return
    }
    batchdel(multipleSelection.value)
  }
</script>

<style scoped lang="scss">
.note {
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.sub {
  color: var(--el-text-color-secondary);
  font-size: 12px;
  line-height: 1.4;
}
</style>
