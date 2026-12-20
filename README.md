# DATAVEX

DATAVEX; sosyal medya yorumlarını tek ekranda incelemeye, duygu durumunu takip etmeye ve örnek/gerçek YouTube yorumlarını yönetmeye yönelik hafif bir web uygulamasıdır.

## Özellikler

- Türkçe ve İngilizce arayüz
- Açık/koyu renk teması
- Koyu temada okunabilir grafik renkleri ve duygu renkleri
- Duygu, kaynak, konu ve tarih aralığı filtreleri
- Yorum ve yazar arama
- Bekliyor/Çözüldü yorum durumu
- Öncelikli yorum göstergeleri
- Tekrar eden konu özeti
- Demo yorum akışı
- Elle yorum ekleyip duygu analizi
- Demo ve YouTube yanıt taslakları
- Kayıtlı filtre görünümleri
- CSV dışa aktarma
- PDF/yazdırma görünümü
- Demo ekip üyeleri
- YouTube OAuth bağlantısı
- Mobil uyumlu PWA desteği

## Teknolojiler

- HTML5 ve CSS3
- Vanilla JavaScript
- Node.js 20+
- Express 4
- Google APIs
- Hapi Iron oturum şifreleme
- Service Worker

## Kurulum

1. Node.js 20 veya daha yeni sürümü yükleyin.
2. Proje klasöründe bağımlılıkları kurun:

```powershell
npm install
```

3. Uygulamayı başlatın:

```powershell
npm start
```

4. Tarayıcıda `http://localhost:3000` adresini açın.

Port başka bir işlem tarafından kullanılıyorsa geçici olarak farklı port kullanın:

```powershell
$env:PORT='3001'
$env:APP_BASE_URL='http://localhost:3001'
npm start
```

## YouTube Bağlantısı

Gerçek YouTube yorumlarını çekmek için Google OAuth ayarları gereklidir.

1. `.env.example` dosyasını `.env` olarak kopyalayın.
2. Google Client ID, Client Secret ve en az 32 karakterlik oturum anahtarını girin.
3. Ayrıntılı adımlar için [YOUTUBE_SETUP.md](YOUTUBE_SETUP.md) dosyasını kullanın.

`.env` dosyası kaynak kontrolüne eklenmemelidir.

## Depolama

Şu an demo yorumları, hesap bağlantıları, tema, dil, kayıtlı görünümler ve çözülme durumları tarayıcının `localStorage` alanında saklanır.

YouTube OAuth oturumu sunucu tarafında şifrelenmiş HttpOnly çerez içinde tutulur. Kullanıcı oturumları ve yorum verileri gerçek bir veritabanına bağlı değildir.

## Klasör Yapısı

- `index.html`: Ana kullanıcı arayüzü
- `styles.css`: Tema ve responsive tasarım
- `app.js`: Filtreler, duygu analizi, durumlar ve demo akış
- `server.js`: Express sunucusu ve YouTube OAuth/API uçları
- `sw.js`: PWA önbelleği
- `manifest.webmanifest`: Uygulama bildirim bilgileri
- `YOUTUBE_SETUP.md`: YouTube kurulumu
- `assets/`: Görseller
- `documentation-assets/`: Proje dökümanındaki ekran görüntüleri
- `DATAVEX-Proje-Aciklama.docx`: Ekran görüntüleri içeren Word dökümanı

## Güvenlik ve Demo Sınırı

- Demo hesaplar gerçek sosyal medya hesaplarına bağlanmaz.
- Yanıtlar sosyal medya platformlarına gönderilmez.
- İletişim formu yalnızca demo modundadır.
- YouTube OAuth bilgileri sunucu ortamında tutulmalıdır.
- Üretim ortamında HTTPS kullanılmalıdır.

## Geliştirme Durumu

Proje bir MVP/prototip aşamasındadır. Gerçek yapay zekâ, çok kullanıcılı hesap sistemi ve kalıcı merkezi veritabanı henüz uygulanmamıştır.
