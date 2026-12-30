// MustDesk: what each page is for, keyed by route meta.title. Shown under the page title and in the help.
const info = {
  Home: 'Sistemin genel durumu ve sık yapılan işler.',
  Help: 'Neyi nerede bulacağınız ve sık karşılaşılan sorunlar.',
  Userinfo: 'Hesap bilgileriniz ve şifre değiştirme.',
  MyPeer: 'Hesabınızla giriş yapılmış bilgisayarlar.',
  AddressBookName: 'Size ait müşteri listeleri ve kimlerle paylaşıldıkları.',
  AddressBooks: 'Kendi listelerinizdeki müşteri bilgisayarları.',
  Tags: 'Müşterileri firmaya göre ayıran etiketler.',
  ShareRecord: 'Web üzerinden paylaşılan bağlantılar.',
  LoginLog: 'Hangi hesapla, ne zaman, nereden giriş yapıldığı.',
  PeerManage: 'Sunucuya kendini bildiren bütün bilgisayarlar; teknisyen bilgisayarları dahil.',
  GroupManage: 'Teknisyenleri ekiplere ayırın. Müşteri listeleri ekiplerle paylaşılır.',
  DeviceGroupManage: 'Cihazları gruplar halinde toplamak için.',
  UserManage: 'Teknisyen hesabı açın, yetkilerini belirleyin, şifresini yenileyin ya da hesabı kapatın.',
  UserAdd: 'Teknisyen bu bilgilerle MustDesk Teknik programına girer.',
  UserEdit: 'Hesap bilgileri ve programda neleri kullanabileceği.',
  AddressBookNameManage: 'Müşteri listelerini hangi ekiplerin göreceğini buradan belirleyin.',
  AddressBookManage: 'Bağlanın, adını ve firmasını düzenleyin. Yeni kurulan bilgisayarlar buraya kendiliğinden eklenir.',
  TagsManage: 'Müşterileri firmaya göre gruplayan etiketler. Kurulumda yazılan firma adından oluşur.',
  OauthManage: 'Google, GitHub gibi harici hesaplarla giriş ayarları.',
  UserToken: 'Şu an açık olan girişler. Birini kapatmak o cihazdan çıkış yaptırır.',
  AuditConnLog: 'Kim, hangi bilgisayara, ne zaman bağlandı.',
  AuditFileLog: 'Bağlantılarda hangi dosyaların aktarıldığı.',
  ServerCmd: 'Bağlantı sunucusuna doğrudan komut gönderme. Yalnızca teknik destek için.',
}

export function menuInfo (title) {
  return info[title] || ''
}
