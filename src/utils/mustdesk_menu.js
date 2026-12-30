import { router } from '@/router'

// MustDesk: the side menu by task, as route names. Routes left out stay reachable by address.
const adminMenu = [
  { items: ['Home'] },
  { title: 'Müşteriler', items: ['UserAddressBook', 'UserAddressBookName', 'UserTag', 'Peer'] },
  { title: 'Ekibim', items: ['UserList', 'UserGroup', 'UserToken'] },
  { title: 'Kayıtlar', items: ['AuditConn', 'AuditFile', 'LoginLog'] },
  { title: 'Hesabım', items: ['MyInfo', 'Help'] },
  { title: 'Gelişmiş', folded: true, items: ['DeviceGroup', 'Oauth', 'ServerCmd'] },
]
const technicianMenu = [
  { items: ['Home'] },
  { title: 'Müşteriler', items: ['MyAddressBookList', 'MyAddressBookCollection', 'MyTagList'] },
  { title: 'Hesabım', items: ['MyInfo', 'MyPeer', 'MyLoginLog', 'Help'] },
]

export function menuGroups (isAdmin) {
  const byName = Object.fromEntries(router.getRoutes().filter(r => r.name).map(r => [r.name, r]))
  return (isAdmin ? adminMenu : technicianMenu)
    .map(g => ({ ...g, items: g.items.map(name => byName[name]).filter(Boolean) }))
    .filter(g => g.items.length)
}
