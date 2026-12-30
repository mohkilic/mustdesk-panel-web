import { ref, onMounted, reactive, watch } from 'vue'
import { changePwd, create, detail, list, update } from '@/api/user'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { list as groups } from '@/api/group'
import { T } from '@/utils/i18n'
import { ENABLE_STATUS } from '@/utils/common_options'

export function useGetDetail (id) {
  let item = ref({})  //保留原始值
  let form = ref(id > 0 ? {} : { group_id: 1, status: ENABLE_STATUS, is_admin: false })
  const groupsList = ref([])
  const getDetail = async (id) => {
    const res = await detail(id)
    item.value = { ...res.data }
    form.value = { ...res.data }
  }
  if (id > 0) {
    onMounted(_ => {getDetail(id)})
  }

  const getGroups = async () => {
    const res = await groups({ page_size: 9999 }).catch(_ => false)
    if (res) {
      groupsList.value = res.data.list
    }
  }
  onMounted(getGroups)
  return {
    form,
    item,
    getDetail,
    groupsList,
  }
}

export function useSubmit (form, id) {
  const root = ref(null)
  const router = useRouter()
  const rules = reactive({
    username: [{ required: true, message: T('ParamRequired', { param: T('Username') }) }],
    // email: [{ required: true, message: T('ParamRequired', { param: T('Email') }) }],
    group_id: [{ required: true, message: T('ParamRequired', { param: T('Group') }) }],
    // nickname: [{ required: true, message: '昵称是必须的' }],
    password: [{ required: true, min: 8, max: 32, message: 'Şifre 8 ile 32 karakter arasında olmalı' }],
    status: [{ required: true, message: T('ParamRequired', { param: T('Status') }) }],
  })

  const validate = async () => {
    const res = await root.value.validate().catch(err => false)
    return res
  }

  const submitCreate = async () => {
    const { password, ...user } = form.value
    const res = await create(user).catch(_ => false)
    if (!res) {
      return false
    }
    // The panel creates accounts without a password, so it is set right after.
    const found = await list({ username: user.username, page_size: 9999 }).catch(_ => false)
    const created = found && found.data.list.find(u => u.username === user.username)
    if (!created || !await changePwd({ id: created.id, password }).catch(_ => false)) {
      ElMessage.warning('Hesap açıldı ama şifre kaydedilemedi. Listeden "Şifreyi Sıfırla" ile belirleyin.')
      router.back()
      return false
    }
    return true
  }

  const submitUpdate = async () => {
    const res = await update(form.value).catch(_ => false)
    return res.code === 0
  }
  const submitFunc = id > 0 ? submitUpdate : submitCreate

  const submit = async () => {
    const v = await validate()
    if (!v) {
      return
    }

    const res = await submitFunc()
    if (res) {
      ElMessage.success(T('OperationSuccess'))
      router.back()
    }
  }

  const cancel = () => {
    router.back()
  }

  return {
    root,
    rules,
    validate,
    submit,
    cancel,
  }
}


