<template>
  <el-card class="form-card" shadow="never">
    <el-form ref="root" label-width="150px" :model="form" :rules="rules">
      <el-form-item :label="T('Username')" prop="username">
        <el-input v-model="form.username"></el-input>
      </el-form-item>
      <el-form-item v-if="isNew" :label="T('Password')" prop="password">
        <el-input v-model="form.password" type="password" show-password autocomplete="new-password"></el-input>
        <div class="tip">Teknisyen programa bu şifreyle girer. En az 8 karakter.</div>
      </el-form-item>
      <el-form-item :label="T('Email')" prop="email">
        <el-input v-model="form.email"></el-input>
      </el-form-item>
      <el-form-item :label="T('Nickname')" prop="nickname">
        <el-input v-model="form.nickname"></el-input>
      </el-form-item>
      <el-form-item :label="T('Group')" prop="group_id">
        <el-select v-model="form.group_id">
          <el-option
              v-for="item in groupsList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          ></el-option>
        </el-select>
        <div class="tip">Müşteri listeleri ekiplerle paylaşılır. Teknisyen, ekibinin listelerini görür.</div>
      </el-form-item>
      <el-form-item :label="T('IsAdmin')" prop="is_admin">
        <el-switch v-model="form.is_admin"
                   :active-value="true"
                   :inactive-value="false"
        ></el-switch>
        <div class="tip">Yöneticiler bu panelde her şeyi değiştirebilir. Teknisyenler için kapalı bırakın.</div>
      </el-form-item>
      <el-form-item label="Hesap açık" prop="status">
        <el-switch v-model="form.status"
                   :active-value="ENABLE_STATUS"
                   :inactive-value="DISABLE_STATUS"
        ></el-switch>
      </el-form-item>
      <el-form-item :label="T('Remark')" prop="remark">
          <el-input v-model="form.remark"></el-input>
      </el-form-item>
      <el-form-item label="Programdaki yetkiler" prop="restrictions">
        <mustdeskPermissions v-model="form.restrictions" :is-admin="form.is_admin === true"></mustdeskPermissions>
      </el-form-item>
      <el-form-item>
        <el-button @click="cancel">{{ T('Cancel') }}</el-button>
        <el-button @click="submit" type="primary">{{ T('Submit') }}</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
  import { useRoute } from 'vue-router'
  import { useGetDetail, useSubmit } from '@/views/user/composables/edit'
  import { ENABLE_STATUS, DISABLE_STATUS } from '@/utils/common_options'
  import { T } from '@/utils/i18n'
  import mustdeskPermissions from '@/views/user/mustdeskPermissions.vue'

  const route = useRoute()
  const isNew = !route.params.id
  const { form, item, getDetail, groupsList } = useGetDetail(route.params.id)

  const { root, rules, validate, submit, cancel } = useSubmit(form, route.params.id)

</script>

<style lang="scss" scoped>
.form-card {
  max-width: 760px;
}

.tip {
  width: 100%;
  color: var(--el-text-color-secondary);
  font-size: 13px;
  line-height: 1.5;
}
</style>
