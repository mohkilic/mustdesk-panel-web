<template>
  <div class="home">
    <div class="hello">
      <div>
        <h1>Merhaba, {{ user.nickname || user.username }}</h1>
        <p>{{ today }}</p>
      </div>
      <el-button v-if="isAdmin" :loading="loading" icon="el-icon-refresh" @click="load">Yenile</el-button>
    </div>

    <el-alert v-if="!isAdmin" type="info" :closable="false" show-icon title="Müşterilere MustDesk Teknik programından bağlanırsınız."
              description="Şirketin müşteri listesi programdaki Müşteriler sekmesindedir. Bu panelde hesabınızı ve kendi eklediğiniz bilgisayarları yönetirsiniz."/>

    <template v-if="isAdmin && data">
      <el-card v-if="steps.some(s => !s.done)" class="block" shadow="never">
        <h2>Kurulumu tamamlayın</h2>
        <div v-for="(s, i) in steps" :key="s.title" class="step" :class="{ done: s.done }">
          <span class="num"><el-icon v-if="s.done"><el-icon-check/></el-icon><template v-else>{{ i + 1 }}</template></span>
          <div>
            <strong>{{ s.title }}</strong>
            <p>{{ s.text }}</p>
          </div>
          <el-button v-if="!s.done" type="primary" @click="s.go">{{ s.button }}</el-button>
        </div>
      </el-card>

      <div class="tiles">
        <router-link v-for="t in tiles" :key="t.label" :to="t.to" class="tile">
          <span class="label"><el-icon><component :is="`el-icon-${t.icon}`"/></el-icon>{{ t.label }}</span>
          <strong>{{ t.value }}</strong>
          <small>{{ t.note }}</small>
        </router-link>
      </div>

      <div class="cols">
        <el-card class="block" shadow="never">
          <h2>Son 7 gündeki bağlantılar</h2>
          <div class="chart" role="img" :aria-label="chartText">
            <div v-for="d in days" :key="d.date" class="day" :title="`${d.long}: ${d.count} bağlantı`">
              <span class="count">{{ d.count }}</span>
              <span v-if="d.count" class="bar" :style="{ height: d.height }"></span>
              <span class="name">{{ d.short }}</span>
            </div>
          </div>
        </el-card>

        <el-card class="block" shadow="never">
          <div class="title"><h2>Son bağlantılar</h2><router-link to="/auditConn">Tümünü gör</router-link></div>
          <p v-if="!data.sessions.length" class="empty">Henüz bağlantı yapılmadı.</p>
          <div v-for="s in data.sessions" :key="s.id" class="row">
            <div><strong>{{ s.alias || s.peer_id }}</strong><small>{{ s.from_name || s.from_peer || 'Bilinmiyor' }} bağlandı</small></div>
            <small :title="s.created_at">{{ timeAgo(s.created_at) }}</small>
          </div>
        </el-card>

        <el-card class="block" shadow="never">
          <div class="title"><h2>Yeni eklenen müşteriler</h2><router-link to="/user/addressBook">Tümünü gör</router-link></div>
          <p v-if="!data.new_customers.length" class="empty">Henüz müşteri yok. Programı kurduğunuz bilgisayar burada belirir.</p>
          <div v-for="c in data.new_customers" :key="c.id" class="row">
            <div><strong>{{ c.alias || c.hostname || c.id }}</strong><small>ID: {{ c.id }}</small></div>
            <online-status :time="c.last_online_time"/>
          </div>
        </el-card>

        <el-card class="block" shadow="never">
          <h2>7 günden uzun süredir görünmeyenler</h2>
          <p v-if="!data.lost.length" class="empty">Yok. Bütün müşteriler son bir hafta içinde görüldü.</p>
          <div v-for="c in data.lost" :key="c.id" class="row">
            <div><strong>{{ c.alias || c.hostname || c.id }}</strong><small>ID: {{ c.id }}</small></div>
            <online-status :time="c.last_online_time"/>
          </div>
          <p v-if="data.customers_lost > data.lost.length" class="empty">Toplam {{ data.customers_lost }} bilgisayar.</p>
        </el-card>
      </div>
    </template>

    <h2 class="section">Ne yapmak istiyorsunuz?</h2>
    <div class="actions">
      <router-link v-for="a in actions" :key="a.title" :to="a.to" class="action">
        <el-icon :size="22"><component :is="`el-icon-${a.icon}`"/></el-icon>
        <div><strong>{{ a.title }}</strong><small>{{ a.text }}</small></div>
      </router-link>
    </div>

    <share-list v-if="data" v-model:visible="sharing" :list-id="data.list_id" :list-user-id="data.list_user_id"
                :usernames="data.without_list" @shared="load"/>
  </div>
</template>

<script setup>
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { summary } from '@/api/mustdesk'
  import { useUserStore } from '@/store/user'
  import { timeAgo } from '@/utils/time'
  import OnlineStatus from '@/components/onlineStatus.vue'
  import ShareList from '@/components/shareList.vue'

  const user = useUserStore()
  const router = useRouter()
  const isAdmin = computed(() => user.route_names.includes('*'))
  const today = new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const data = ref(null)
  const loading = ref(false)
  const sharing = ref(false)
  const load = async () => {
    loading.value = true
    const res = await summary().catch(_ => false)
    loading.value = false
    if (res) {
      data.value = res.data
    }
  }
  let timer
  onMounted(() => {
    if (!isAdmin.value) return
    load()
    timer = setInterval(() => document.hidden || load(), 60 * 1000)
  })
  onUnmounted(() => clearInterval(timer))

  const steps = computed(() => {
    const d = data.value
    const blind = d.without_list
    return [
      {
        title: 'Teknisyen hesabı açın',
        text: d.technicians ? `${d.technicians} teknisyen hesabı var.` : 'Her teknisyen programa kendi hesabıyla girer.',
        done: d.technicians > 0, button: 'Hesap aç', go: () => router.push('/user/add'),
      },
      {
        title: 'Müşteri listesini teknisyenlerle paylaşın',
        text: !d.technicians ? 'Önce teknisyen hesabı açın.'
          : blind.length ? `Listeyi programda göremeyenler: ${blind.join(', ')}` : 'Bütün teknisyenler listeyi görüyor.',
        done: d.technicians > 0 && !blind.length, button: 'Paylaş', go: () => { sharing.value = true },
      },
      {
        title: 'İlk müşteri bilgisayarını kurun',
        text: d.customers ? 'Müşteriler listeye kendiliğinden ekleniyor.' : 'MustDesk kurulan bilgisayar listeye kendiliğinden eklenir.',
        done: d.customers > 0, button: 'Nasıl yapılır?', go: () => router.push('/help'),
      },
    ]
  })

  const tiles = computed(() => {
    const d = data.value
    return [
      { label: 'Müşteri bilgisayarı', icon: 'Monitor', value: d.customers, note: 'Listede kayıtlı', to: '/user/addressBook' },
      { label: 'Şu an çevrim içi', icon: 'Connection', value: d.customers_online, note: `${d.customers} bilgisayardan`, to: '/user/addressBook' },
      { label: 'Teknisyen', icon: 'User', value: d.technicians, note: 'Açık hesap', to: '/user/index' },
      { label: 'Bugünkü bağlantı', icon: 'Tickets', value: d.sessions_today, note: 'Gece yarısından beri', to: '/auditConn' },
    ]
  })

  const days = computed(() => {
    const max = Math.max(1, ...data.value.days.map(d => d.count))
    return data.value.days.map(d => {
      const date = new Date(`${d.date}T12:00:00`)
      return {
        ...d,
        height: `${d.count / max * 100}%`,
        short: date.toLocaleDateString('tr-TR', { weekday: 'short' }),
        long: date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }),
      }
    })
  })
  const chartText = computed(() => days.value.map(d => `${d.long}: ${d.count}`).join(', '))

  const actions = computed(() => isAdmin.value ? [
    { title: 'Müşteri bilgisayarı bul', text: 'Ad, firma ya da ID ile arayın', icon: 'Search', to: '/user/addressBook' },
    { title: 'Teknisyen hesabı aç', text: 'Kullanıcı adı, şifre ve yetkiler', icon: 'Plus', to: '/user/add' },
    { title: 'Teknisyen yetkilerini değiştir', text: 'Dosya, kamera, terminal izinleri', icon: 'Lock', to: '/user/index' },
    { title: 'Listeyi kimlerin göreceğini seç', text: 'Ekiplerle paylaşım', icon: 'Share', to: '/user/addressBookName' },
    { title: 'Kim nereye bağlanmış?', text: 'Bağlantı kayıtları', icon: 'Tickets', to: '/auditConn' },
    { title: 'Yardım', text: 'Neyi nerede bulacağınız', icon: 'QuestionFilled', to: '/help' },
  ] : [
    { title: 'Kendi müşterilerim', text: 'Kendi listelerinizdeki bilgisayarlar', icon: 'Monitor', to: '/my/address_book' },
    { title: 'Şifremi değiştir', text: 'Hesap bilgileriniz', icon: 'Lock', to: '/my/info' },
    { title: 'Yardım', text: 'Neyi nerede bulacağınız', icon: 'QuestionFilled', to: '/help' },
  ])
</script>

<style scoped lang="scss">
.home {
  max-width: 1320px;
  margin: 0 auto;
}

h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 650;
}

h2 {
  margin: 0 0 14px;
  font-size: 16px;
  font-weight: 650;

  &.section {
    margin-top: 26px;
  }
}

.el-alert {
  --el-alert-bg-color: var(--el-color-primary-light-9);
  padding: 14px 18px;
  color: var(--el-text-color-primary);

  :deep(.el-alert__icon) {
    color: var(--el-color-primary);
  }

  :deep(.el-alert__description) {
    color: var(--el-text-color-regular);
  }
}

small, p {
  color: var(--el-text-color-secondary);
}

.hello, .title, .row, .step {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.hello {
  margin-bottom: 20px;

  p {
    margin: 4px 0 0;
  }
}

.title a {
  margin-bottom: 14px;
  color: var(--el-color-primary);
  font-size: 13px;
  text-decoration: none;
}

.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 16px;
  margin: 16px 0;
}

.tile, .action {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 12px;
  background: var(--el-bg-color);
  color: inherit;
  text-decoration: none;

  &:hover, &:focus-visible {
    border-color: var(--el-color-primary);
    outline: none;
  }
}

.tile {
  padding: 18px 20px;

  .label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--el-text-color-regular);
    font-size: 14px;

    .el-icon {
      color: var(--el-color-primary);
    }
  }

  strong {
    display: block;
    margin: 8px 0 2px;
    font-size: 32px;
    font-weight: 650;
    line-height: 1.15;
  }
}

.cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
  gap: 16px;
}

.row {
  padding: 10px 0;
  border-top: 1px solid var(--el-border-color-lighter);
  font-size: 14px;

  > div {
    min-width: 0;
  }

  strong {
    display: block;
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > small {
    flex-shrink: 0;
  }
}

.empty {
  margin: 0;
  padding: 8px 0;
  font-size: 14px;
}

.step {
  padding: 12px 0;
  border-top: 1px solid var(--el-border-color-lighter);

  > div {
    flex: 1;
  }

  p {
    margin: 2px 0 0;
    font-size: 14px;
  }

  .num {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: var(--el-color-primary);
    color: #fff;
    font-weight: 600;
  }

  &.done .num {
    background: #16a34a;
  }
}

.chart {
  display: flex;
  gap: 8px;
  height: 230px;

  .day {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    min-width: 0;
    border-radius: 8px;

    &:hover {
      background: var(--el-fill-color-light);
    }
  }

  .count {
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
  }

  .bar {
    flex-shrink: 1;
    width: 24px;
    min-height: 2px;
    border-radius: 4px 4px 0 0;
    background: var(--el-color-primary);
  }

  .name {
    width: 100%;
    padding: 8px 0 6px;
    border-top: 1px solid var(--el-border-color);
    color: var(--el-text-color-secondary);
    font-size: 13px;
    text-align: center;
  }
}

.actions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 14px;
}

.action {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;

  .el-icon {
    flex-shrink: 0;
    color: var(--el-color-primary);
  }

  strong {
    display: block;
    margin-bottom: 2px;
    font-size: 14px;
    font-weight: 600;
  }
}
</style>
