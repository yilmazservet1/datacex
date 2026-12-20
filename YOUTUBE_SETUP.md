# YouTube OAuth kurulumu

Bu ilk entegrasyon, YouTube kanal sahibinin Google OAuth onayıyla kendi kanalındaki son yorumları DATAVEX'e okur. Google şifresi veya OAuth token'ı DATAVEX arayüzüne yazılmaz. Demo hesap düğmeleri diğer platformlar için örnek akış üretmeye devam eder.

## 1. Gerekli araç

- Node.js 20 veya üzeri
- Google hesabı ve YouTube kanalı

Node.js kurulduktan sonra bu klasörde `npm install` ve ardından `npm start` çalıştırılır. Uygulama `http://localhost:3000` adresinde açılır.

## 2. Google Cloud projesi

1. [Google Cloud Console](https://console.cloud.google.com/) içinde bir proje oluştur veya seç.
2. API Library'den **YouTube Data API v3**'ü etkinleştir.
3. OAuth consent screen / Google Auth Platform'da uygulama bilgilerini doldur. İlk test için uygulamayı **Testing** durumunda bırak ve bağlanacak Google hesabını test kullanıcısı olarak ekle.
4. Credentials bölümünde **OAuth client ID → Web application** oluştur.
5. Authorized redirect URI olarak tam şunu ekle:

   `http://localhost:3000/api/youtube/callback`

6. İstemci kimliğini ve gizli anahtarı Google Cloud'dan al. Bunları sohbete veya kaynak koduna koyma.

YouTube yorum erişimi `youtube.force-ssl`, kanal bilgisi `youtube.readonly` OAuth izinlerini ister. Google'ın resmi belgeleri: [OAuth web server flow](https://developers.google.com/identity/protocols/oauth2/web-server), [commentThreads.list](https://developers.google.com/youtube/data/reference/rest/v3/commentThreads/list).

## 3. Yerel gizli ayarlar

PowerShell'de `.env.example` dosyasını `.env` olarak kopyala:

```powershell
Copy-Item .env.example .env
```

`.env` dosyasına şu değerleri yalnızca yerel olarak gir:

```env
PORT=3000
APP_BASE_URL=http://localhost:3000
GOOGLE_CLIENT_ID=Google_Cloud_client_ID
GOOGLE_CLIENT_SECRET=Google_Cloud_client_secret
DATAVEX_SESSION_SECRET=uzun-ve-rastgele-en-az-32-karakterlik-bir-deger
```

`DATAVEX_SESSION_SECRET` üretmek için Node.js kurulduktan sonra:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

`.env` Git'e dahil edilmez. DATAVEX, OAuth bilgilerini sunucu tarafında tutar; tarayıcıya yalnızca şifrelenmiş, HttpOnly oturum çerezi verilir.

## 4. Bağlantıyı dene

`npm start` ile backend'i başlat, `http://localhost:3000` sayfasını aç, **Hesapları bağla → Google ile YouTube'u bağla** seçeneğine bas ve test kullanıcısı olan kanal sahibi hesabıyla izin ver. Sonra **YouTube yorumlarını getir** düğmesi en son 50 yorumu akışa ekler. Yeni yorumlar grafiklere ve kaynak sayımına dahil edilir.

## Yayına alma notu

Şu an bir alan adı veya hosting olmadığı için gerçek bağlantı yalnızca localhost ayarlarıyla hazırlanabilir. Yayına geçerken HTTPS destekleyen bir hosting seç; `APP_BASE_URL` değerini HTTPS alan adına çevir ve aynı `/api/youtube/callback` adresini Google Cloud'daki Authorized redirect URI listesine ekle. Hosting ortamında `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` ve `DATAVEX_SESSION_SECRET` değerlerini secret/environment variable olarak tanımla; `.env` dosyasını sunucuya veya repoya yükleme. Public kullanımdan önce Google OAuth uygulama doğrulaması gerekebilir.
