// MustDesk: explanations behind the "i" icon next to each menu entry, keyed by route meta.title.
const info = {
  My: 'Kendi hesabınıza ait bilgiler, cihazlar ve adres defterleri.',
  Userinfo: 'Adınız, e-postanız ve şifre değiştirme.',
  MyPeer: 'Hesabınızla giriş yapılmış cihazlar.',
  AddressBookName: 'Sahibi olduğunuz adres defterleri ve kimlerle paylaşıldıkları.',
  AddressBooks: 'Adres defterlerinizdeki müşteri bilgisayarları. Programdaki listeyle aynıdır.',
  Tags: 'Müşterileri gruplamak için etiketler (ör. firma adı).',
  ShareRecord: 'Web üzerinden paylaştığınız bağlantılar.',
  LoginLog: 'Hangi hesapla, ne zaman, nereden giriş yapıldığı.',
  System: 'Yönetici ayarları: kullanıcılar, cihazlar, adres defterleri ve kayıtlar.',
  PeerManage: 'Sunucuya kendini bildiren tüm bilgisayarlar. Kurulan müşteriler burada görünür.',
  GroupManage: 'Teknisyen grupları. Paylaşımlı grupta herkes birbirinin cihazlarını görür.',
  DeviceGroupManage: 'Cihazları gruplar halinde toplamak için.',
  UserManage: 'Teknisyen hesaplarını ekleyin, düzenleyin ya da kapatın.',
  AddressBookNameManage: 'Tüm adres defterleri. "Musteriler" defteri yeni kurulan müşterileri otomatik alır.',
  AddressBookManage: 'Tüm adres defterlerindeki kayıtlar; takma ad, etiket ve şifre buradan düzenlenir.',
  TagsManage: 'Tüm kullanıcıların etiketleri.',
  OauthManage: 'Google, GitHub gibi harici hesaplarla giriş ayarları.',
  UserToken: 'Açık oturumlar. Bir oturumu silmek o cihazdan çıkış yaptırır.',
  AuditConnLog: 'Kim, hangi bilgisayara, ne zaman bağlandı.',
  AuditFileLog: 'Bağlantılarda hangi dosyaların aktarıldığı.',
  ServerCmd: 'Bağlantı sunucusuna doğrudan komut gönderme (ileri düzey).',
}

export function menuInfo (title) {
  return info[title] || ''
}
