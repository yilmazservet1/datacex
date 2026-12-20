const platforms = [
  { id: "instagram", name: "Instagram", mark: "IG", short: "IG", handle: "@instagram_demo" },
  { id: "facebook", name: "Facebook", mark: "f", short: "f", handle: "DATAVEX Demo" },
  { id: "youtube", name: "YouTube", mark: "▶", short: "YT", handle: "@youtube_demo" },
  { id: "tiktok", name: "TikTok", mark: "♪", short: "TT", handle: "@tiktok_demo" },
  { id: "x", name: "X", mark: "X", short: "X", handle: "@x_demo" },
  { id: "linkedin", name: "LinkedIn", mark: "in", short: "in", handle: "DATAVEX Demo" },
  { id: "datavex", name: "DATAVEX", mark: "D", short: "D", handle: "Elle eklenen" }
];

const examples = [
  { id: "sample-1", author: "Brooklyn Simmons", platform: "linkedin", daysAgo: 3, text: "Bu ürünü kullanmaya başladığımdan beri iş akışım çok daha kolay. Kesinlikle tavsiye ederim!", textEn: "My workflow has been so much easier since I started using this product. I definitely recommend it!", sentiment: "Olumlu" },
  { id: "sample-2", author: "Wade Warren", platform: "x", daysAgo: 3, text: "Gerçek zamanlı analiz özelliği harika, aradığım her şeyi tek yerde bulabiliyorum.", textEn: "The real-time analytics feature is great. I can find everything I need in one place.", sentiment: "Olumlu" },
  { id: "sample-3", author: "Guy Hawkins", platform: "linkedin", daysAgo: 2, text: "Özelleştirme seçenekleri biraz daha fazla olsaydı çok daha iyi olabilirdi.", textEn: "It would be much better if there were more customization options.", sentiment: "Olumsuz" },
  { id: "sample-4", author: "Kathryn Murphy", platform: "instagram", daysAgo: 2, text: "Tasarımı sade ve kullanımı kolay. Fiyatı da gayet uygun görünüyor.", textEn: "The design is simple and easy to use. The price seems quite reasonable too.", sentiment: "Olumlu" },
  { id: "sample-5", author: "Ralph Edwards", platform: "x", daysAgo: 1, text: "Destek ekibi sorunumu hızlıca çözdü. Böyle ilgili bir ekip görmek güzel.", textEn: "The support team resolved my issue quickly. It's great to see such a helpful team.", sentiment: "Olumlu" },
  { id: "sample-6", author: "Savannah Nguyen", platform: "x", daysAgo: 1, text: "Uygulama bazen çok yavaş çalışıyor ve beklediğim özellikler eksik.", textEn: "The app is sometimes very slow, and some features I expected are missing.", sentiment: "Olumsuz" },
  { id: "sample-7", author: "Devon Lane", platform: "youtube", daysAgo: 0, text: "Yeni güncellemenin görünümü hoşuma gitti, sonuçlar da oldukça başarılı.", textEn: "I like the look of the new update, and the results are really good.", sentiment: "Olumlu" },
  { id: "sample-8", author: "Marvin McKinney", platform: "linkedin", daysAgo: 0, text: "Güncelleme bugün geldi. Henüz uygulamayı detaylı inceleme fırsatım olmadı.", textEn: "The update arrived today. I haven't had a chance to take a close look yet.", sentiment: "Nötr" }
];

const demoReplies = {
  instagram: [
    { text: "Yeni tasarım çok güzel, kullanımı da inanılmaz kolay!", textEn: "The new design is lovely, and the app is incredibly easy to use!", sentiment: "Olumlu" },
    { text: "Son güncellemeden sonra uygulama yavaş çalışıyor.", textEn: "The app has been slow since the latest update.", sentiment: "Olumsuz" }
  ],
  facebook: [
    { text: "Destek ekibiniz çok yardımcı oldu, teşekkürler!", textEn: "Your support team was very helpful, thank you!", sentiment: "Olumlu" },
    { text: "Siparişim geç geldi ve deneyimim kötüydü.", textEn: "My order arrived late, and the experience was poor.", sentiment: "Olumsuz" }
  ],
  youtube: [
    { text: "Anlatım çok faydalı olmuş, emeğinize sağlık!", textEn: "This explanation was really helpful. Thanks for your work!", sentiment: "Olumlu" },
    { text: "Video güzel ama bazı bilgiler eksik kalmış.", textEn: "The video was good, but some information was missing.", sentiment: "Nötr" }
  ],
  tiktok: [
    { text: "Bayıldım, kesinlikle tavsiye ederim!", textEn: "I love it and would definitely recommend it!", sentiment: "Olumlu" },
    { text: "Beklediğim kadar iyi değil, memnun kalmadım.", textEn: "It isn't as good as I expected, and I'm disappointed.", sentiment: "Olumsuz" }
  ],
  x: [
    { text: "Hızlı ve başarılı bir çözüm, teşekkürler!", textEn: "A fast and effective solution, thank you!", sentiment: "Olumlu" },
    { text: "Bu özellik sürekli sorun çıkarıyor.", textEn: "This feature keeps causing problems.", sentiment: "Olumsuz" }
  ],
  linkedin: [
    { text: "Ekibinizin yaklaşımı çok profesyonel ve başarılı.", textEn: "Your team is very professional and effective.", sentiment: "Olumlu" },
    { text: "Ürün beklentilerimi karşılamadı, oldukça yetersiz.", textEn: "The product didn't meet my expectations and feels inadequate.", sentiment: "Olumsuz" }
  ]
};

const translations = {
  tr: {
    pageTitle: "DATAVEX — Sosyal Dinleme",
    metaDescription: "DATAVEX sosyal medya yorum duygu analizi uygulaması",
    brandHome: "DATAVEX ana sayfa",
    mainMenu: "Ana menü",
    dashboard: "Dashboard",
    commentFeed: "Yorum akışı",
    ai: "Yapay zekâ",
    about: "Hakkımızda",
    contact: "İletişim",
    languageLabel: "Dil / Language",
    themeToMono: "Siyah beyaz temaya geç",
    themeToColor: "Renkli temaya geç",
    displaySettings: "Gösterim ayarları",
    dateRange: "Tarih aralığı",
    last2Months: "Son 2 ay",
    last30Days: "Son 30 gün",
    last7Days: "Son 7 gün",
    demoFeedLabel: "Demo verisi",
    connectAccounts: "Hesapları bağla",
    addDemoComments: "Demo yorumları ekle",
    socialAccountConnections: "Sosyal hesap bağlantıları",
    socialAccounts: "Sosyal hesaplar",
    socialAccountsDescription: "Buradan platform hesaplarını yönetebilirsin. Şimdilik demo bağlantıları gerçek hesaba erişmez; yalnızca örnek yorum ekler.",
    youtubeOAuth: "YouTube · gerçek OAuth bağlantısı",
    connectGoogle: "Google ile bağla",
    getYoutubeComments: "YouTube yorumlarını getir",
    disconnect: "Bağlantıyı kes",
    setupGuide: "Kurulum rehberi",
    commentAnalytics: "Yorum istatistikleri",
    commentSources: "Yorum kaynakları",
    inFeed: "akışta",
    sourceChartInfo: "Kaynak grafiği bilgisi",
    commentTrend: "Yorum eğilimi",
    inSelectedRange: "seçili aralıkta",
    trendChartInfo: "Yorum eğilimi bilgisi",
    trendChartDescription: "Seçili tarih aralığındaki yorum sayısının zaman içindeki dağılımı",
    sentimentImpact: "Yorumların duygu etkisi",
    commentImpact: "Yorum etkisi",
    sentimentDistribution: "Olumlu, olumsuz ve nötr dağılımı",
    sentimentInfo: "Duygu dağılımı bilgisi",
    positive: "Olumlu",
    negative: "Olumsuz",
    neutral: "Nötr",
    priorityLabel: "Öncelikli",
    priorityBadge: "ÖNCELİKLİ",
    priorityFilterLabel: "Öncelikli yorumları filtrele",
    priorityAlert: "Öncelikli yorum",
    topicFilterLabel: "Konuya göre filtrele",
    commentSearchLabel: "Yorumlarda ara",
    commentSearchPlaceholder: "Yazar veya yorum ara...",
    allStatuses: "Tüm durumlar",
    pendingStatus: "Bekliyor",
    resolvedStatus: "Çözüldü",
    markResolved: "Çözüldü olarak işaretle",
    reopenComment: "Tekrar bekleyene al",
    recurringTopic: "En sık tekrar eden konu",
    recurringTopicCount: "{{topic}} · {{count}} yorum",
    noRecurringTopic: "Seçili aralıkta tekrarlayan konu bulunamadı",
    allTopics: "Tüm konular",
    topicDelivery: "Kargo ve teslimat",
    topicSupport: "Destek",
    topicPrice: "Fiyat",
    topicQuality: "Ürün kalitesi",
    topicFeature: "Özellik isteği",
    topicGeneral: "Genel",
    sentimentChartDescription: "Yorumların duygu dağılımı",
    sentimentFilterHint: "Duyguya göre yorumları filtrelemek için bir gruba dokun.",
    latestComments: "Son yorumlar",
    analyzeComment: "Yorum analiz et",
    clearFilters: "Filtreleri temizle",
    pasteComment: "Analiz etmek istediğin yorumu yapıştır",
    commentPlaceholder: "Örn. Ürün çok güzel, hızlı teslimat için teşekkürler!",
    analyze: "Analiz et",
    emptyFeed: "Bu filtrelerde gösterilecek yorum yok.",
    demoDisclaimer: "Demo içerikleri örnek amaçlıdır",
    backToTop: "Başa dön ↑",
    replyAssistant: "YANIT ASİSTANI",
    aiAutoReply: "Yapay zekâ ile otomatik yanıt",
    aiDescription: "Demo akışındaki yeni yorumlara örnek yanıt hazırlar. Yanıtlar yalnızca bu ekranda görünür; hiçbir sosyal medya hesabına gönderilmez.",
    replyEngine: "Yanıt motoru",
    demoReplyAssistant: "DATAVEX demo yanıt asistanı",
    geminiSetup: "Google Gemini · API kurulumu gerekli",
    openAiSetup: "OpenAI · API kurulumu gerekli",
    prepareAutoReplies: "Demo yorumlarına otomatik yanıt hazırla",
    aboutKicker: "DATAVEX HAKKINDA",
    aboutTitle: "Yorumları anlamlı içgörülere dönüştür.",
    aboutDescription: "DATAVEX, işletmelerin sosyal medya yorumlarını tek akışta incelemesine; yorum kaynaklarını, zaman içindeki eğilimleri ve olumlu/olumsuz/nötr geri bildirimleri görmesine yardımcı olan bir sosyal dinleme uygulamasıdır.",
    aboutPoint1Title: "Tek yerde görünürlük",
    aboutPoint1Text: "Farklı platformlardan gelen geri bildirimleri ortak bir akışta takip etmeyi hedefler.",
    aboutPoint2Title: "Duygu ve eğilim analizi",
    aboutPoint2Text: "Olumlu, olumsuz ve nötr yorumları ayırarak müşteri deneyimindeki değişimleri fark etmeye yardımcı olur.",
    aboutPoint3Title: "Şeffaf demo",
    aboutPoint3Text: "Örnek veriler ve yanıtlar açıkça demo olarak işaretlenir; bağlı olmayan hesaplardan gerçek veri alındığı iddia edilmez.",
    aboutStatus: "DATAVEX geliştirme aşamasındadır. Gerçek platform bağlantıları ve canlı AI özellikleri, ilgili servisler yapılandırıldığında kullanılabilir.",
    contactKicker: "İLETİŞİM",
    contactTitle: "DATAVEX ekibine ulaş",
    contactDescription: "Ürün önerisi, iş birliği veya teknik geri bildirimini aşağıdaki formdan hazırlayabilirsin.",
    contactEmailTitle: "E-posta",
    contactEmailText: "Henüz resmi bir destek adresi tanımlanmadı.",
    contactResponseTitle: "Yanıt ve gizlilik",
    contactResponseText: "Form demo modunda; bilgiler gönderilmez veya kaydedilmez.",
    yourName: "Adın",
    yourEmail: "E-posta adresin",
    insertEmailAt: "E-posta alanına @ ekle (AltGr+Q)",
    emailShortcutHint: "Kısayol: AltGr + Q",
    namePlaceholder: "Ad Soyad",
    emailPlaceholder: "ornek@eposta.com",
    messageTopic: "Konu",
    chooseTopic: "Bir konu seç",
    topicFeedback: "Ürün geri bildirimi",
    topicPartnership: "İş birliği",
    topicSupport: "Teknik destek",
    topicOther: "Diğer",
    yourMessage: "Mesajın",
    messagePlaceholder: "Mesajını buraya yaz...",
    prepareMessage: "Mesajı hazırla",
    contactFormNote: "Demo form: bilgiler bu cihazdan gönderilmez ve saklanmaz.",
    chooseSavedView: "Görünüm seç",
    savedViews: "Kayıtlı görünümler",
    savedViewName: "Görünüm adı",
    saveView: "Görünümü kaydet",
    deleteView: "Sil",
    exportFilteredHint: "Geçerli filtrelerdeki yorumları dışa aktar",
    exportCsv: "CSV indir",
    exportPdf: "PDF yazdır",
    team: "EKİP",
    teamTitle: "Ekip ve roller",
    teamDescription: "Bu yerel demo ekip üyelerini yalnızca bu oturumda gösterir. Davet gönderilmez ve üyeler sunucuya kaydedilmez.",
    memberName: "Üye adı",
    memberNamePlaceholder: "Örn. Deniz",
    memberRole: "Rol",
    roleOwner: "Yönetici",
    roleAnalyst: "Analist",
    roleViewer: "Görüntüleyici",
    addTeamMember: "Demo üye ekle",
    priorityReceived: "Öncelikli olabilecek yeni bir yorum geldi; lütfen incele.",
    replyApprove: "Taslağı onayla",
    replyApproved: "Onaylandı · gönderilmedi",
    replyApprovalNotice: "Yanıt taslağı onaylandı; sosyal medyaya gönderilmedi.",
    replyCopy: "Yanıtı kopyala",
    replyCopied: "Yanıt taslağı panoya kopyalandı.",
    replyCopyUnavailable: "Panoya erişilemiyor; yanıt gönderilmedi.",
    topicLabel: "Konu: {{topic}}",
    priorityCountAria: "{{count}} öncelikli yorum. Filtrelemek için seç.",
    viewNameRequired: "Kaydetmek için bir görünüm adı yaz.",
    viewAlreadyExists: "Bu isimde kayıtlı bir görünüm zaten var.",
    viewSaved: "Görünüm bu cihazda kaydedildi.",
    savedViewSaveFailed: "Kayıtlı görünümler bu cihazda saklanamadı.",
    viewDeleted: "Kayıtlı görünüm silindi.",
    viewSelectionRequired: "Önce bir kayıtlı görünüm seç.",
    teamMemberAdded: "Demo ekip üyesi bu oturum için eklendi.",
    teamMemberRequired: "Ekip üyesi için bir ad gir.",
    exportNothing: "Dışa aktarılacak yorum bulunamadı.",
    csvExported: "CSV dosyası indirildi.",
    csvExportFailed: "CSV dosyası hazırlanamadı.",
    csvDate: "Tarih",
    csvPlatform: "Platform",
    csvAuthor: "Yazar",
    csvSentiment: "Duygu",
    csvTopic: "Konu",
    csvPriority: "Öncelikli",
    csvComment: "Yorum",
    csvReply: "Yanıt taslağı",
    csvApproved: "Onaylandı",
    yes: "Evet",
    no: "Hayır",
    printReportMeta: "{{date}} · {{count}} yorum · {{filters}}",
    pdfPrintHint: "PDF olarak kaydetmek için yazdırma penceresinde PDF hedefini seç.",
    contactDemoNotSent: "Bu form demo modunda; mesajın gönderilmedi ve bilgiler kaydedilmedi.",
    commentsCount: "{{count}} yorum",
    feedDescription: "{{count}} yorum gösteriliyor · demo içerikleri ve senin analizlerin",
    allSources: "Tüm kaynaklar",
    allSentiments: "tüm duygular",
    sourceCountAria: "{{name}}: {{count}} yorum. Filtrelemek için seç.",
    sourceCountTitle: "{{name}}: {{count}} yorum",
    filterSentimentAria: "{{sentiment}} yorumları filtrele",
    filterPlatformAria: "{{name}} yorumlarına göre filtrele",
    copyComment: "Yorumu kopyala",
    shareComment: "Yorumu paylaş",
    copyUnsupported: "Panoya kopyalama bu tarayıcıda desteklenmiyor.",
    copySuccess: "Yorum panoya kopyalandı.",
    copyFailed: "Yorum kopyalanamadı; tarayıcı izinlerini kontrol et.",
    shareTitle: "DATAVEX yorum analizi",
    shareFailed: "Yorum paylaşılamadı.",
    shareFallbackCopied: "Paylaşım desteklenmiyor; yorum panoya kopyalandı.",
    shareUnsupported: "Bu tarayıcı paylaşım veya pano erişimini desteklemiyor.",
    replyDemoHeading: "Demo AI yanıtı · gönderilmedi",
    replyDraftHeading: "Yanıt taslağı",
    positiveReply: "Güzel geri bildirimin için teşekkür ederiz. Seni memnun etmesine sevindik!",
    negativeReply: "Geri bildirimin için teşekkürler. Yaşadığın durumu inceleyip yardımcı olmak isteriz.",
    neutralReply: "Yorumun için teşekkür ederiz. Sorun olursa yardımcı olmaktan memnuniyet duyarız.",
    aiRepliesOn: "Demo otomatik yanıtlar açık. Yanıtlar yalnızca ekranda simüle edilir, sosyal medyaya gönderilmez.",
    aiRepliesOff: "Demo otomatik yanıtlar kapalı. Yeni yorumlara örnek yanıt eklenmeyecek.",
    now: "Şimdi",
    today: "Bugün",
    hoursAgo: "{{count}} saat önce",
    yesterday: "Dün",
    daysAgo: "{{count}} gün önce",
    demoTag: "DEMO",
    demoStreamAuthor: "demo akışı",
    demoAccountAuthor: "demo hesabı",
    allFilterSummary: "Tüm kaynaklar · tüm duygular",
    commentAnalyzed: "Yorum analiz edildi ve akışa eklendi.",
    commentsSaveFailed: "Yorumlar bu cihazda saklanamadı.",
    accountsSaveFailed: "Hesap durumu bu cihazda saklanamadı.",
    chartInfoToast: "Grafik, seçili tarih aralığındaki yorum akışından oluşturulur.",
    streamOn: "Demo akışı açık · her 60 sn",
    streamPaused: "Demo akışı duraklatıldı",
    pauseStream: "Akışı duraklat",
    resumeStream: "Akışı sürdür",
    streamResumed: "Demo yorum akışı yeniden başladı.",
    accountsConnectedCount: "Hesapları bağla ({{count}})",
    addDemoCommentsCount: "Demo yorumları ekle ({{count}})",
    accountNotConnected: "Bağlı değil",
    demoConnect: "Demo bağla",
    demoDisconnect: "Bağlı · Ayır",
    accountDisconnectAria: "{{name}} demo bağlantısını ayır",
    accountConnectAria: "{{name}} demo hesabını bağla",
    demoAccountDisconnected: "{{name}} demo hesabı ayrıldı.",
    demoAccountConnected: "{{name}} demo hesabı bağlandı. Gerçek hesabına erişilmedi.",
    connectDemoFirst: "Önce demo hesaplarından birini bağla.",
    noDemoAccounts: "Bağlı demo hesaplardan yorum alınamadı.",
    demoCommentsAdded: "{{count}} örnek yorum akışa eklendi. Gerçek hesaplardan veri alınmadı.",
    streamPauseLabel: "Demo akışını duraklat",
    streamResumeLabel: "Demo akışını sürdür",
    youtubeSetupMissing: "Backend açık, ancak Google OAuth ayarları eksik. Kurulum rehberini tamamla.",
    youtubeConnected: "Gerçek hesap bağlı: {{name}}.",
    youtubeChannelsConnected: "{{count}} YouTube kanalı",
    youtubeNoChannel: "Google hesabı bağlı görünüyor ancak erişilebilir kanal bulunamadı.",
    youtubeReady: "Google OAuth hazır. Gerçek YouTube hesabını bağlayabilirsin.",
    youtubeStartBackend: "Gerçek bağlantı için backend'i başlat; adımlar Kurulum rehberi'nde.",
    backendUnavailable: "Backend'e ulaşılamıyor. Node.js kurup npm start ile başlat.",
    youtubeBackendMissing: "YouTube backend is not available.",
    youtubeSyncFailed: "YouTube yorumları alınamadı.",
    youtubeDisconnectedWarning: "Bağlantı bu tarayıcıdan kaldırıldı; Google token'ı ayrıca iptal edilemedi.",
    youtubeDisconnected: "YouTube hesabı bağlantısı kesildi.",
    youtubeCommentsAdded: "{{count}} yeni YouTube yorumu eklendi; grafikler güncellendi.",
    youtubeNoNewComments: "Yeni YouTube yorumu yok; yorum akışı güncel.",
    cannotDisconnectYoutube: "YouTube bağlantısı kesilemedi.",
    youtubeResultConnected: "YouTube hesabı bağlandı.",
    youtubeResultNoChannel: "Google hesabında erişilebilir bir YouTube kanalı bulunamadı.",
    youtubeResultDenied: "YouTube bağlantı izni verilmedi.",
    youtubeStateError: "Güvenli bağlantı doğrulanamadı. Yeniden dene.",
    youtubeConnectError: "YouTube hesabı bağlanamadı. Kurulum ayarlarını kontrol et.",
    youtubeSetupRequired: "Önce Google OAuth kurulumunu tamamla.",
    youtubeResultGeneric: "YouTube bağlantı adımı tamamlanamadı.",
    sentimentPositive: "Olumlu",
    sentimentNegative: "Olumsuz",
    sentimentNeutral: "Nötr",
    demoFeedbackPrefix: "Senin analizin"
  },
  en: {
    pageTitle: "DATAVEX — Social Listening",
    metaDescription: "DATAVEX social media comment sentiment analysis",
    brandHome: "DATAVEX home",
    mainMenu: "Main menu",
    dashboard: "Dashboard",
    commentFeed: "Comment feed",
    ai: "AI",
    about: "About",
    contact: "Contact",
    languageLabel: "Language / Dil",
    themeToMono: "Switch to monochrome theme",
    themeToColor: "Switch to color theme",
    displaySettings: "Display settings",
    dateRange: "Date range",
    last2Months: "Last 2 months",
    last30Days: "Last 30 days",
    last7Days: "Last 7 days",
    demoFeedLabel: "Demo data",
    connectAccounts: "Connect accounts",
    addDemoComments: "Add demo comments",
    socialAccountConnections: "Social account connections",
    socialAccounts: "Social accounts",
    socialAccountsDescription: "Manage platform accounts here. Demo connections do not access real accounts; they only add sample comments.",
    youtubeOAuth: "YouTube · real OAuth connection",
    connectGoogle: "Connect with Google",
    getYoutubeComments: "Fetch YouTube comments",
    disconnect: "Disconnect",
    setupGuide: "Setup guide",
    commentAnalytics: "Comment analytics",
    commentSources: "Comment sources",
    inFeed: "in feed",
    sourceChartInfo: "Source chart information",
    commentTrend: "Comment trend",
    inSelectedRange: "in selected range",
    trendChartInfo: "Comment trend information",
    trendChartDescription: "Comment count over time in the selected date range",
    sentimentImpact: "Sentiment impact of comments",
    commentImpact: "Comment sentiment",
    sentimentDistribution: "Positive, negative, and neutral distribution",
    sentimentInfo: "Sentiment distribution information",
    positive: "Positive",
    negative: "Negative",
    neutral: "Neutral",
    priorityLabel: "Priority",
    priorityBadge: "PRIORITY",
    priorityFilterLabel: "Filter priority comments",
    priorityAlert: "Priority comment",
    topicFilterLabel: "Filter by topic",
    commentSearchLabel: "Search comments",
    commentSearchPlaceholder: "Search author or comment...",
    allStatuses: "All statuses",
    pendingStatus: "Pending",
    resolvedStatus: "Resolved",
    markResolved: "Mark as resolved",
    reopenComment: "Move back to pending",
    recurringTopic: "Most frequent topic",
    recurringTopicCount: "{{topic}} · {{count}} comments",
    noRecurringTopic: "No recurring topic in the selected range",
    allTopics: "All topics",
    topicDelivery: "Shipping & delivery",
    topicSupport: "Support",
    topicPrice: "Pricing",
    topicQuality: "Product quality",
    topicFeature: "Feature request",
    topicGeneral: "General",
    sentimentChartDescription: "Comment sentiment distribution",
    sentimentFilterHint: "Select a group to filter comments by sentiment.",
    latestComments: "Recent comments",
    analyzeComment: "Analyze a comment",
    clearFilters: "Clear filters",
    pasteComment: "Paste a comment to analyze",
    commentPlaceholder: "e.g. Great product, thanks for the fast delivery!",
    analyze: "Analyze",
    emptyFeed: "No comments match these filters.",
    demoDisclaimer: "Demo content is for illustration only",
    backToTop: "Back to top ↑",
    replyAssistant: "REPLY ASSISTANT",
    aiAutoReply: "Automatic replies with AI",
    aiDescription: "Prepares sample replies for new comments in the demo feed. Replies appear only here and are never sent to social media.",
    replyEngine: "Reply engine",
    demoReplyAssistant: "DATAVEX demo reply assistant",
    geminiSetup: "Google Gemini · API setup required",
    openAiSetup: "OpenAI · API setup required",
    prepareAutoReplies: "Prepare automatic replies for demo comments",
    aboutKicker: "ABOUT DATAVEX",
    aboutTitle: "Turn conversations into meaningful insights.",
    aboutDescription: "DATAVEX is a social listening app designed to help businesses review social media comments in one feed, understand where feedback comes from, follow trends over time, and spot positive, negative, and neutral responses.",
    aboutPoint1Title: "A clearer view in one place",
    aboutPoint1Text: "Follow feedback from different platforms in a shared comment stream.",
    aboutPoint2Title: "Sentiment and trend insights",
    aboutPoint2Text: "Group positive, negative, and neutral comments to help notice changes in customer experience.",
    aboutPoint3Title: "Transparent demo",
    aboutPoint3Text: "Sample data and replies are clearly marked as demos. DATAVEX does not claim to receive data from unconnected accounts.",
    aboutStatus: "DATAVEX is in development. Live platform connections and AI features require the relevant services to be configured.",
    contactKicker: "CONTACT",
    contactTitle: "Get in touch with DATAVEX",
    contactDescription: "Use the form below to prepare product feedback, partnership ideas, or technical questions.",
    contactEmailTitle: "Email",
    contactEmailText: "An official support email has not been set up yet.",
    contactResponseTitle: "Replies and privacy",
    contactResponseText: "The form is in demo mode; information is not sent or stored.",
    yourName: "Your name",
    yourEmail: "Your email",
    insertEmailAt: "Insert @ into email (AltGr+Q)",
    emailShortcutHint: "Shortcut: AltGr + Q",
    namePlaceholder: "Full name",
    emailPlaceholder: "you@example.com",
    messageTopic: "Topic",
    chooseTopic: "Choose a topic",
    topicFeedback: "Product feedback",
    topicPartnership: "Partnership",
    topicSupport: "Technical support",
    topicOther: "Other",
    yourMessage: "Your message",
    messagePlaceholder: "Write your message here...",
    prepareMessage: "Prepare message",
    contactFormNote: "Demo form: information is not sent from this device or stored.",
    chooseSavedView: "Choose a view",
    savedViews: "Saved views",
    savedViewName: "View name",
    saveView: "Save view",
    deleteView: "Delete",
    exportFilteredHint: "Export comments using the current filters",
    exportCsv: "Download CSV",
    exportPdf: "Print PDF",
    team: "TEAM",
    teamTitle: "Team and roles",
    teamDescription: "This local demo shows team members only for this session. No invitations are sent and members are not saved to a server.",
    memberName: "Member name",
    memberNamePlaceholder: "e.g. Alex",
    memberRole: "Role",
    roleOwner: "Owner",
    roleAnalyst: "Analyst",
    roleViewer: "Viewer",
    addTeamMember: "Add demo member",
    priorityReceived: "A new comment may need priority attention. Please review it.",
    replyApprove: "Approve draft",
    replyApproved: "Approved · not sent",
    replyApprovalNotice: "Reply draft approved; it was not sent to social media.",
    replyCopy: "Copy reply",
    replyCopied: "Reply draft copied to clipboard.",
    replyCopyUnavailable: "Clipboard access is unavailable; the reply was not sent.",
    topicLabel: "Topic: {{topic}}",
    priorityCountAria: "{{count}} priority comments. Select to filter.",
    viewNameRequired: "Enter a name to save this view.",
    viewAlreadyExists: "A saved view with this name already exists.",
    viewSaved: "View saved on this device.",
    savedViewSaveFailed: "Saved views could not be stored on this device.",
    viewDeleted: "Saved view deleted.",
    viewSelectionRequired: "Select a saved view first.",
    teamMemberAdded: "Demo team member added for this session.",
    teamMemberRequired: "Enter a name for the team member.",
    exportNothing: "There are no comments to export.",
    csvExported: "CSV file downloaded.",
    csvExportFailed: "Could not prepare the CSV file.",
    csvDate: "Date",
    csvPlatform: "Platform",
    csvAuthor: "Author",
    csvSentiment: "Sentiment",
    csvTopic: "Topic",
    csvPriority: "Priority",
    csvComment: "Comment",
    csvReply: "Reply draft",
    csvApproved: "Approved",
    yes: "Yes",
    no: "No",
    printReportMeta: "{{date}} · {{count}} comment{{plural}} · {{filters}}",
    pdfPrintHint: "To save as PDF, choose a PDF destination in the print dialog.",
    contactDemoNotSent: "This form is in demo mode; your message was not sent and your information was not stored.",
    commentsCount: "{{count}} comment{{plural}}",
    feedDescription: "Showing {{count}} comment{{plural}} · demo content and your analyses",
    allSources: "All sources",
    allSentiments: "all sentiments",
    sourceCountAria: "{{name}}: {{count}} comment{{plural}}. Select to filter.",
    sourceCountTitle: "{{name}}: {{count}} comment{{plural}}",
    filterSentimentAria: "Filter {{sentiment}} comments",
    filterPlatformAria: "Filter by {{name}} comments",
    copyComment: "Copy comment",
    shareComment: "Share comment",
    copyUnsupported: "Copying to the clipboard is not supported in this browser.",
    copySuccess: "Comment copied to clipboard.",
    copyFailed: "Could not copy the comment. Check your browser permissions.",
    shareTitle: "DATAVEX comment analysis",
    shareFailed: "Could not share the comment.",
    shareFallbackCopied: "Sharing is unavailable; the comment was copied to the clipboard.",
    shareUnsupported: "This browser does not support sharing or clipboard access.",
    replyDemoHeading: "Demo AI reply · not sent",
    replyDraftHeading: "Reply draft",
    positiveReply: "Thanks for the kind feedback. We're glad you're enjoying it!",
    negativeReply: "Thanks for sharing your feedback. We'd like to look into this and help.",
    neutralReply: "Thanks for your comment. We're happy to help if you have any questions.",
    aiRepliesOn: "Demo automatic replies are on. Replies are simulated here and are not sent to social media.",
    aiRepliesOff: "Demo automatic replies are off. New comments will not get sample replies.",
    now: "Now",
    today: "Today",
    hoursAgo: "{{count}} hours ago",
    yesterday: "Yesterday",
    daysAgo: "{{count}} days ago",
    demoTag: "DEMO",
    demoStreamAuthor: "demo feed",
    demoAccountAuthor: "demo account",
    allFilterSummary: "All sources · all sentiments",
    commentAnalyzed: "Comment analyzed and added to the feed.",
    commentsSaveFailed: "Comments could not be saved on this device.",
    accountsSaveFailed: "Account settings could not be saved on this device.",
    chartInfoToast: "The chart is based on comments in the selected date range.",
    streamOn: "Demo feed live · every 60 sec",
    streamPaused: "Demo feed paused",
    pauseStream: "Pause feed",
    resumeStream: "Resume feed",
    streamResumed: "The demo comment feed has resumed.",
    accountsConnectedCount: "Connect accounts ({{count}})",
    addDemoCommentsCount: "Add demo comments ({{count}})",
    accountNotConnected: "Not connected",
    demoConnect: "Connect demo",
    demoDisconnect: "Connected · Remove",
    accountDisconnectAria: "Disconnect {{name}} demo account",
    accountConnectAria: "Connect {{name}} demo account",
    demoAccountDisconnected: "{{name}} demo account disconnected.",
    demoAccountConnected: "{{name}} demo account connected. No real account was accessed.",
    connectDemoFirst: "Connect a demo account first.",
    noDemoAccounts: "No comments were available from connected demo accounts.",
    demoCommentsAdded: "{{count}} sample comments added. No data was fetched from real accounts.",
    streamPauseLabel: "Pause demo feed",
    streamResumeLabel: "Resume demo feed",
    youtubeSetupMissing: "The backend is running, but Google OAuth settings are missing. Complete the setup guide.",
    youtubeConnected: "Real account connected: {{name}}.",
    youtubeChannelsConnected: "{{count}} YouTube channel{{plural}}",
    youtubeNoChannel: "A Google account appears to be connected, but no accessible channel was found.",
    youtubeReady: "Google OAuth is ready. You can connect a real YouTube account.",
    youtubeStartBackend: "Start the backend for a real connection; see the setup guide for steps.",
    backendUnavailable: "Cannot reach the backend. Install Node.js and run npm start.",
    youtubeBackendMissing: "YouTube backend is not available.",
    youtubeSyncFailed: "Could not fetch YouTube comments.",
    youtubeDisconnectedWarning: "The connection was removed from this browser, but the Google token could not be revoked.",
    youtubeDisconnected: "YouTube account disconnected.",
    youtubeCommentsAdded: "{{count}} new YouTube comment{{plural}} added; charts updated.",
    youtubeNoNewComments: "No new YouTube comments; the feed is up to date.",
    cannotDisconnectYoutube: "Could not disconnect YouTube.",
    youtubeResultConnected: "YouTube account connected.",
    youtubeResultNoChannel: "No accessible YouTube channel was found for this Google account.",
    youtubeResultDenied: "YouTube connection permission was not granted.",
    youtubeStateError: "Could not verify the secure connection. Please try again.",
    youtubeConnectError: "Could not connect the YouTube account. Check the setup.",
    youtubeSetupRequired: "Complete Google OAuth setup first.",
    youtubeResultGeneric: "The YouTube connection step could not be completed.",
    sentimentPositive: "Positive",
    sentimentNegative: "Negative",
    sentimentNeutral: "Neutral",
    demoFeedbackPrefix: "Your analysis"
  }
};

const positiveWords = [
  "harika", "mükemmel", "muazzam", "süper", "güzel", "beğendim", "begendim",
  "bayıldım", "bayildim", "seviyorum", "sevdi", "başarılı", "basarili",
  "kaliteli", "hızlı", "hizli", "eşsiz", "esiz", "iyi", "teşekkür", "tesekkur",
  "tebrikler", "favori", "muhteşem", "muhtesem", "kusursuz", "öneririm",
  "oneririm", "memnun", "eğlenceli", "eglenceli", "güvenilir", "guvenilir",
  "yardımcı", "yardimci", "faydalı", "faydali", "profesyonel", "kolay", "hoşuma",
  "good", "great", "excellent", "amazing", "love", "easy", "helpful", "fast",
  "recommend", "thanks", "thank you", "wonderful", "perfect", "useful", "happy",
  "satisfied", "friendly", "reliable", "awesome", "enjoy"
];

const negativeWords = [
  "kötü", "kotu", "berbat", "rezalet", "çirkin", "cirkin", "beğenmedim",
  "begenmedim", "nefret", "yetersiz", "kötüleşti", "kotulesti", "yavaş",
  "yavas", "pahalı", "pahali", "sıkıcı", "sikici", "başarısız", "basarisiz",
  "kalitesiz", "kırık", "kirik", "sorun", "problem", "hayal kırıklığı",
  "hayal kirikligi", "bıktım", "biktim", "sevmedim", "korkunç", "korkunc",
  "pişman", "pisman", "iğrenç", "igrenc", "şikayet", "sikayet",
  "geç geldi", "geç", "zayıf", "zayif", "yetersiz",
  "bad", "terrible", "awful", "hate", "slow", "broken", "poor", "disappointed",
  "unhelpful", "expensive", "waste", "worst", "issue", "unhappy", "dissatisfied",
  "missing", "buggy", "unreliable"
];

const intensifiers = ["çok", "cok", "gerçekten", "gercekten", "inanılmaz", "inanilmaz", "son derece", "aşırı", "asiri"];
const grid = document.querySelector("#mentionGrid");
const composer = document.querySelector("#composer");
const input = document.querySelector("#commentInput");
const charCount = document.querySelector("#charCount");
const navCount = document.querySelector("#navCount");
const mentionCount = document.querySelector("#mentionCount");
const trendTotal = document.querySelector("#trendTotal");
const themeButton = document.querySelector("#themeButton");
const themeColor = document.querySelector('meta[name="theme-color"]');
const openComposerButton = document.querySelector("#openComposer");
const periodSelect = document.querySelector("#periodSelect");
const sourceChart = document.querySelector("#sourceChart");
const trendArea = document.querySelector("#trendArea");
const trendLine = document.querySelector("#trendLine");
const trendAxis = document.querySelector("#trendAxis");
const accountGrid = document.querySelector("#accountGrid");
const accountsPanel = document.querySelector("#accountsPanel");
const manageAccountsButton = document.querySelector("#manageAccounts");
const syncButton = document.querySelector("#syncButton");
const activeFilters = document.querySelector("#activeFilters");
const clearFiltersButton = document.querySelector("#clearFilters");
const emptyFeed = document.querySelector("#emptyFeed");
const feedDescription = document.querySelector("#feedDescription");
const toast = document.querySelector("#toast");
const youtubeStatus = document.querySelector("#youtubeStatus");
const youtubeChannelSelect = document.querySelector("#youtubeChannelSelect");
const youtubeConnectButton = document.querySelector("#youtubeConnectButton");
const youtubeSyncButton = document.querySelector("#youtubeSyncButton");
const youtubeDisconnectButton = document.querySelector("#youtubeDisconnectButton");
const positiveCount = document.querySelector("#positiveCount");
const negativeCount = document.querySelector("#negativeCount");
const neutralCount = document.querySelector("#neutralCount");
const positivePercent = document.querySelector("#positivePercent");
const negativePercent = document.querySelector("#negativePercent");
const neutralPercent = document.querySelector("#neutralPercent");
const positiveSegment = document.querySelector("#positiveSegment");
const negativeSegment = document.querySelector("#negativeSegment");
const neutralSegment = document.querySelector("#neutralSegment");
const streamStatus = document.querySelector("#streamStatus");
const streamStatusText = document.querySelector("#streamStatusText");
const streamToggle = document.querySelector("#streamToggle");
const autoReplyToggle = document.querySelector("#autoReplyToggle");
const aiStatus = document.querySelector("#aiStatus");
const currentYear = document.querySelector("#currentYear");
const languageSelect = document.querySelector("#languageSelect");
const contactForm = document.querySelector("#contactForm");
const contactEmailInput = document.querySelector('#contactForm input[name="email"]');
const insertEmailAtButton = document.querySelector("#insertEmailAt");
const metaDescription = document.querySelector('meta[name="description"]');
const topicFilter = document.querySelector("#topicFilter");
const commentSearch = document.querySelector("#commentSearch");
const statusFilter = document.querySelector("#statusFilter");
const topicSummary = document.querySelector("#topicSummary");
const priorityToggle = document.querySelector("#priorityToggle");
const priorityCount = document.querySelector("#priorityCount");
const savedViewSelect = document.querySelector("#savedViewSelect");
const savedViewName = document.querySelector("#savedViewName");
const saveViewButton = document.querySelector("#saveViewButton");
const deleteViewButton = document.querySelector("#deleteViewButton");
const exportCsvButton = document.querySelector("#exportCsvButton");
const exportPdfButton = document.querySelector("#exportPdfButton");
const printReportMeta = document.querySelector("#printReportMeta");
const teamButton = document.querySelector("#teamButton");
const teamPanel = document.querySelector("#teamPanel");
const teamMembersContainer = document.querySelector("#teamMembers");
const teamForm = document.querySelector("#teamForm");
const teamMemberName = document.querySelector("#teamMemberName");
const teamMemberRole = document.querySelector("#teamMemberRole");
let currentLanguage = ["tr", "en"].includes(localStorage.getItem("datavex-language"))
  ? localStorage.getItem("datavex-language")
  : "tr";

function t(key, values = {}) {
  const template = translations[currentLanguage][key];
  if (typeof template !== "string") {
    console.error(`DATAVEX translation is missing: ${currentLanguage}.${key}`);
    return key;
  }
  const replacements = {
    ...values,
    plural: currentLanguage === "en" && Number(values.count) === 1 ? "" : "s"
  };
  return template.replace(/\{\{(\w+)\}\}/g, (match, name) => String(replacements[name] ?? match));
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  document.title = t("pageTitle");
  metaDescription.content = t("metaDescription");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  themeButton.setAttribute("aria-label", document.body.classList.contains("dark-theme") ? t("themeToColor") : t("themeToMono"));
}

const savedComments = readStoredArray("datavex-comments");
const savedAccounts = readStoredArray("datavex-demo-accounts");
const comments = [
  ...examples.map((item) => ({
    ...item,
    isDemo: true,
    isSeed: true,
    createdAt: Date.now() - item.daysAgo * 24 * 60 * 60 * 1000
  })),
  ...savedComments.filter(isValidStoredComment)
];
let connectedAccounts = new Set(savedAccounts.filter((id) => id !== "youtube" && platforms.some((platform) => platform.id === id)));
const filters = { source: null, sentiment: null, topic: null, priority: false, search: "", status: null };
const savedViews = readStoredArray("datavex-saved-views").filter(isValidSavedView);
const teamMembers = [
  { name: "DATAVEX Owner", role: "owner" },
  { name: "Demo Analyst", role: "analyst" }
];
let toastTimer;
let demoStreamTimer;
let demoStreamIndex = 0;
const demoStreamEnabled = localStorage.getItem("datavex-demo-stream") !== "paused";
autoReplyToggle.checked = localStorage.getItem("datavex-auto-reply") !== "off";

function readStoredArray(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    console.error(`DATAVEX local storage value is not an array: ${key}`);
    return [];
  } catch (error) {
    console.error(`DATAVEX could not read local storage value: ${key}`, error);
    return [];
  }
}

function isValidStoredComment(item) {
  return item
    && typeof item.id === "string"
    && typeof item.author === "string"
    && typeof item.text === "string"
    && typeof item.createdAt === "number"
    && platforms.some((platform) => platform.id === item.platform)
    && ["Olumlu", "Olumsuz", "Nötr"].includes(item.sentiment);
}

function isValidSavedView(item) {
  return item
    && typeof item.id === "string"
    && typeof item.name === "string"
    && typeof item.period === "number"
    && item.filters
    && (item.filters.source === null || platforms.some((platform) => platform.id === item.filters.source))
    && (item.filters.sentiment === null || ["Olumlu", "Olumsuz", "Nötr"].includes(item.filters.sentiment))
    && (item.filters.topic === null || ["delivery", "support", "price", "quality", "feature", "general"].includes(item.filters.topic))
    && typeof item.filters.priority === "boolean";
}

function saveComments() {
  try {
    localStorage.setItem("datavex-comments", JSON.stringify(comments.filter((item) => !item.isSeed && !item.isStream)));
  } catch (error) {
    console.error("DATAVEX yorumları bu cihazda saklanamadı.", error);
    showToast(t("commentsSaveFailed"));
  }
}

function saveAccounts() {
  try {
    localStorage.setItem("datavex-demo-accounts", JSON.stringify([...connectedAccounts]));
  } catch (error) {
    console.error("DATAVEX demo hesap ayarları saklanamadı.", error);
    showToast(t("accountsSaveFailed"));
  }
}

function saveSavedViews() {
  try {
    localStorage.setItem("datavex-saved-views", JSON.stringify(savedViews));
  } catch (error) {
    console.error("DATAVEX saved views could not be stored.", error);
    showToast(t("savedViewSaveFailed"));
  }
}

function renderSavedViews() {
  const selectedId = savedViewSelect.value;
  savedViewSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = t("chooseSavedView");
  savedViewSelect.append(placeholder);
  savedViews.forEach((view) => {
    const option = document.createElement("option");
    option.value = view.id;
    option.textContent = view.name;
    savedViewSelect.append(option);
  });
  if (savedViews.some((view) => view.id === selectedId)) {
    savedViewSelect.value = selectedId;
  }
  deleteViewButton.disabled = !savedViewSelect.value;
}

function applySavedView(view) {
  periodSelect.value = String(view.period);
  filters.source = view.filters.source;
  filters.sentiment = view.filters.sentiment;
  filters.topic = view.filters.topic;
  filters.priority = view.filters.priority;
  renderDashboard();
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function normalizeText(text) {
  return text.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}

function analyzeComment(text) {
  const normalized = normalizeText(text);
  if (!normalized) return "Nötr";

  let positiveScore = 0;
  let negativeScore = 0;

  positiveWords.forEach((word) => {
    if (normalized.includes(word)) {
      const count = normalized.split(word).length - 1;
      const weight = intensifiers.some((item) => normalized.includes(`${item} ${word}`)) ? 2 : 1;
      positiveScore += count * weight;
    }
  });

  negativeWords.forEach((word) => {
    if (normalized.includes(word)) {
      const count = normalized.split(word).length - 1;
      const weight = intensifiers.some((item) => normalized.includes(`${item} ${word}`)) ? 2 : 1;
      negativeScore += count * weight;
    }
  });

  ["iyi değil", "iyi degil", "güzel değil", "guzel degil", "memnun değil", "memnun degil", "beğenmedim", "begenmedim", "hiç memnun", "hic memnun", "asla tavsiye", "not good", "not helpful", "not recommend", "does not work", "doesnt work", "don't like", "dont like"].forEach((pattern) => {
    if (normalized.includes(pattern)) negativeScore += 2;
  });

  if (positiveScore > negativeScore) return "Olumlu";
  if (negativeScore > positiveScore) return "Olumsuz";
  return "Nötr";
}

function sentimentClass(sentiment) {
  if (sentiment === "Olumlu") return "positive";
  if (sentiment === "Olumsuz") return "negative";
  return "neutral";
}

function sentimentLabel(sentiment) {
  if (sentiment === "Olumlu") return t("sentimentPositive");
  if (sentiment === "Olumsuz") return t("sentimentNegative");
  return t("sentimentNeutral");
}

function getCommentTopic(text) {
  const normalized = normalizeText(text);
  const categories = [
    { id: "delivery", words: ["kargo", "teslimat", "sipariş", "geç geldi", "shipping", "delivery", "order", "arrived late"] },
    { id: "support", words: ["destek", "yardım", "yardim", "müşteri hizmet", "support", "help", "customer service"] },
    { id: "price", words: ["fiyat", "ücret", "ucret", "pahalı", "pahali", "price", "pricing", "expensive", "cheap", "cost"] },
    { id: "feature", words: ["özellik", "ozellik", "özelleştirme", "ozellestirme", "feature", "customization", "missing feature", "request"] },
    { id: "quality", words: ["kalite", "kaliteli", "kalitesiz", "kırık", "kirik", "ürün kalitesi", "quality", "defective", "defect", "broken"] }
  ];
  return categories.find((category) => category.words.some((word) => normalized.includes(word)))?.id || "general";
}

function getTopicLabel(topic) {
  const labels = {
    delivery: "topicDelivery",
    support: "topicSupport",
    price: "topicPrice",
    quality: "topicQuality",
    feature: "topicFeature",
    general: "topicGeneral"
  };
  return t(labels[topic] || "topicGeneral");
}

function isPriorityComment(comment) {
  const normalized = normalizeText(comment.text);
  const urgentWords = ["acil", "hemen", "ivedi", "urgent", "asap", "immediately", "security breach", "hacked"];
  const escalationWords = ["iade", "refund", "chargeback", "çözülmedi", "cozulmedi", "unresolved", "şikayet", "sikayet", "complaint", "fraud"];
  return urgentWords.some((word) => normalized.includes(word))
    || (comment.sentiment === "Olumsuz" && escalationWords.some((word) => normalized.includes(word)));
}

function createDemoReply(sentiment) {
  if (sentiment === "Olumlu") {
    return t("positiveReply");
  }
  if (sentiment === "Olumsuz") {
    return t("negativeReply");
  }
  return t("neutralReply");
}

function updateAiStatus() {
  aiStatus.textContent = t(autoReplyToggle.checked ? "aiRepliesOn" : "aiRepliesOff");
}

function getSelectedDays() {
  return Number(periodSelect.value) || 60;
}

function getDateFilteredComments() {
  const cutoff = Date.now() - getSelectedDays() * 24 * 60 * 60 * 1000;
  return comments.filter((item) => item.createdAt >= cutoff && item.createdAt <= Date.now());
}

function getVisibleComments() {
  return getDateFilteredComments()
    .filter((item) => !filters.source || item.platform === filters.source)
    .filter((item) => !filters.sentiment || item.sentiment === filters.sentiment)
    .filter((item) => !filters.topic || getCommentTopic(item.text) === filters.topic)
    .filter((item) => !filters.priority || isPriorityComment(item))
    .filter((item) => {
      if (!filters.status) return true;
      return (item.status || "pending") === filters.status;
    })
    .filter((item) => {
      const query = filters.search.trim().toLocaleLowerCase(currentLanguage);
      if (!query) return true;
      return `${item.author} ${item.text}`.toLocaleLowerCase(currentLanguage).includes(query);
    })
    .sort((a, b) => b.createdAt - a.createdAt);
}

function formatAge(timestamp, isNew) {
  const hours = Math.floor((Date.now() - timestamp) / (60 * 60 * 1000));
  if (hours < 1) return isNew ? t("now") : t("today");
  if (hours < 24) return t("hoursAgo", { count: hours });
  const days = Math.floor(hours / 24);
  return days === 1 ? t("yesterday") : t("daysAgo", { count: days });
}

function createMentionCard(mention) {
  const platform = platforms.find((item) => item.id === mention.platform);
  const card = document.createElement("article");
  card.className = `mention-card${mention.isNew ? " new-mention" : ""}`;
  const priority = isPriorityComment(mention);
  card.classList.toggle("priority-comment", priority);

  const top = document.createElement("div");
  top.className = "mention-top";
  const platformIcon = document.createElement("span");
  platformIcon.className = "platform-icon";
  platformIcon.textContent = platform.short;
  const author = document.createElement("div");
  author.className = "mention-author";
  const authorName = document.createElement("strong");
  authorName.textContent = mention.platform === "datavex"
    ? t("demoFeedbackPrefix")
    : mention.isStream
      ? `${platform.name} ${t("demoStreamAuthor")}`
      : mention.isDemo && !mention.isSeed
        ? `${platform.name} ${t("demoAccountAuthor")}`
        : mention.author;
  const age = document.createElement("span");
  age.textContent = formatAge(mention.createdAt, mention.isNew);
  author.append(authorName, age);
  if (mention.isDemo || mention.isSeed) {
    const demoTag = document.createElement("span");
    demoTag.className = "demo-tag";
    demoTag.textContent = t("demoTag");
    author.append(demoTag);
  }
  top.append(platformIcon, author);

  const text = document.createElement("p");
  text.className = "mention-text";
  text.textContent = currentLanguage === "en" && mention.textEn ? mention.textEn : mention.text;

  const tags = document.createElement("div");
  tags.className = "comment-tags";
  const topic = document.createElement("span");
  topic.className = "topic-chip";
  topic.textContent = t("topicLabel", { topic: getTopicLabel(getCommentTopic(mention.text)) });
  tags.append(topic);
  if (priority) {
    const priorityBadge = document.createElement("span");
    priorityBadge.className = "priority-badge";
    priorityBadge.textContent = t("priorityBadge");
    tags.append(priorityBadge);
  }

  if (mention.autoReplyText) {
    const reply = document.createElement("div");
    reply.className = "auto-reply";
    const replyHeading = document.createElement("strong");
    replyHeading.textContent = mention.replyApproved ? t("replyApproved") : t("replyDemoHeading");
    const replyText = document.createElement("span");
    replyText.textContent = mention.replyMode === "demo" ? createDemoReply(mention.sentiment) : mention.autoReplyText;
    const replyTools = document.createElement("div");
    replyTools.className = "reply-tools";
    const copyReplyButton = document.createElement("button");
    copyReplyButton.type = "button";
    copyReplyButton.textContent = t("replyCopy");
    copyReplyButton.addEventListener("click", () => {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        showToast(t("replyCopyUnavailable"));
        return;
      }
      navigator.clipboard.writeText(replyText.textContent)
        .then(() => showToast(t("replyCopied")))
        .catch((error) => {
          console.error("DATAVEX reply draft could not be copied:", error);
          showToast(t("replyCopyUnavailable"));
        });
    });
    replyTools.append(copyReplyButton);
    if (!mention.replyApproved) {
      const approveButton = document.createElement("button");
      approveButton.type = "button";
      approveButton.textContent = t("replyApprove");
      approveButton.addEventListener("click", () => {
        mention.replyApproved = true;
        if (!mention.isSeed && !mention.isStream) saveComments();
        renderDashboard();
        showToast(t("replyApprovalNotice"));
      });
      replyTools.append(approveButton);
    }
    reply.append(replyHeading, replyText, replyTools);
    card.append(top, text, tags, reply);
  } else {
    card.append(top, text, tags);
  }

  const statusButton = document.createElement("button");
  statusButton.type = "button";
  statusButton.className = `comment-status ${(mention.status || "pending") === "resolved" ? "resolved" : "pending"}`;
  const resolved = (mention.status || "pending") === "resolved";
  statusButton.textContent = resolved ? `✓ ${t("resolvedStatus")}` : t("pendingStatus");
  statusButton.setAttribute("aria-label", resolved ? t("reopenComment") : t("markResolved"));
  statusButton.addEventListener("click", () => {
    mention.status = resolved ? "pending" : "resolved";
    if (!mention.isSeed && !mention.isStream) saveComments();
    renderDashboard();
  });
  card.append(statusButton);

  const sentiment = document.createElement("button");
  sentiment.className = `sentiment-row ${sentimentClass(mention.sentiment)}`;
  sentiment.type = "button";
  sentiment.setAttribute("aria-label", t("filterSentimentAria", { sentiment: sentimentLabel(mention.sentiment) }));
  const dot = document.createElement("span");
  dot.className = "sentiment-dot";
  const label = document.createElement("span");
  label.textContent = sentimentLabel(mention.sentiment);
  sentiment.append(dot, label);
  sentiment.addEventListener("click", () => {
    filters.sentiment = filters.sentiment === mention.sentiment ? null : mention.sentiment;
    renderDashboard();
  });

  const actions = document.createElement("div");
  actions.className = "mention-actions";
  const sourceButton = document.createElement("button");
  sourceButton.className = "source-label";
  sourceButton.type = "button";
  sourceButton.setAttribute("aria-label", t("filterPlatformAria", { name: platform.name }));
  const sourceIcon = document.createElement("span");
  sourceIcon.textContent = "↗";
  sourceButton.append(sourceIcon, document.createTextNode(platform.name));
  sourceButton.addEventListener("click", () => {
    filters.source = filters.source === mention.platform ? null : mention.platform;
    renderDashboard();
  });

  const actionIcons = document.createElement("span");
  actionIcons.className = "action-icons";
  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.setAttribute("aria-label", t("copyComment"));
  copyButton.title = t("copyComment");
  copyButton.textContent = "▢";
  copyButton.addEventListener("click", () => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showToast(t("copyUnsupported"));
      return;
    }
    navigator.clipboard.writeText(mention.text)
      .then(() => showToast(t("copySuccess")))
      .catch((error) => {
        console.error("DATAVEX yorumu panoya kopyalayamadı.", error);
        showToast(t("copyFailed"));
      });
  });
  const shareButton = document.createElement("button");
  shareButton.type = "button";
  shareButton.setAttribute("aria-label", t("shareComment"));
  shareButton.title = t("shareComment");
  shareButton.textContent = "↗";
  shareButton.addEventListener("click", () => shareComment(mention.text));
  actionIcons.append(copyButton, shareButton);
  actions.append(sourceButton, actionIcons);
  card.append(sentiment, actions);
  return card;
}

function shareComment(text) {
  if (navigator.share) {
    navigator.share({ title: t("shareTitle"), text })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("DATAVEX yorumu paylaşamadı.", error);
          showToast(t("shareFailed"));
        }
      });
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(t("shareFallbackCopied")))
      .catch((error) => {
        console.error("DATAVEX paylaşım yedeği başarısız oldu.", error);
        showToast(t("shareFailed"));
      });
    return;
  }
  showToast(t("shareUnsupported"));
}

function renderMentions() {
  const visible = getVisibleComments();
  grid.replaceChildren(...visible.map(createMentionCard));
  grid.hidden = visible.length === 0;
  emptyFeed.hidden = visible.length !== 0;
  navCount.textContent = String(visible.length);

  const activeLabels = [];
  if (filters.source) activeLabels.push(platforms.find((item) => item.id === filters.source)?.name || filters.source);
  if (filters.sentiment) activeLabels.push(sentimentLabel(filters.sentiment));
  if (filters.topic) activeLabels.push(getTopicLabel(filters.topic));
  if (filters.priority) activeLabels.push(t("priorityLabel"));
  if (filters.status) activeLabels.push(filters.status === "resolved" ? t("resolvedStatus") : t("pendingStatus"));
  if (filters.search.trim()) activeLabels.push(`"${filters.search.trim()}"`);
  activeFilters.textContent = activeLabels.length ? activeLabels.join(" · ") : t("allFilterSummary");
  clearFiltersButton.hidden = !filters.source && !filters.sentiment && !filters.topic && !filters.priority && !filters.status && !filters.search.trim();
  topicFilter.value = filters.topic || "";
  statusFilter.value = filters.status || "";
  commentSearch.value = filters.search;
  feedDescription.textContent = t("feedDescription", { count: visible.length });

  const counts = new Map();
  getDateFilteredComments().forEach((comment) => {
    const topic = getCommentTopic(comment.text);
    counts.set(topic, (counts.get(topic) || 0) + 1);
  });
  const topTopic = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  topicSummary.innerHTML = "";
  if (topTopic) {
    const label = document.createElement("strong");
    label.textContent = t("recurringTopic");
    const value = document.createElement("span");
    value.textContent = t("recurringTopicCount", { topic: getTopicLabel(topTopic[0]), count: topTopic[1] });
    topicSummary.append(label, value);
  } else {
    topicSummary.textContent = t("noRecurringTopic");
  }
}

function renderSentimentImpact(dateComments) {
  const counts = { Olumlu: 0, Olumsuz: 0, Nötr: 0 };
  dateComments.forEach((comment) => {
    counts[comment.sentiment] += 1;
  });
  const total = dateComments.length;
  const values = [
    { count: positiveCount, percentage: positivePercent, segment: positiveSegment, sentiment: "Olumlu" },
    { count: negativeCount, percentage: negativePercent, segment: negativeSegment, sentiment: "Olumsuz" },
    { count: neutralCount, percentage: neutralPercent, segment: neutralSegment, sentiment: "Nötr" }
  ];

  values.forEach((item) => {
    const count = counts[item.sentiment];
    const percent = total ? Math.round((count / total) * 100) : 0;
    item.count.textContent = String(count);
    item.percentage.textContent = `%${percent}`;
    item.segment.style.width = `${percent}%`;
  });
}

function renderSources(dateComments) {
  const counts = new Map(platforms.map((platform) => [platform.id, 0]));
  dateComments.forEach((comment) => counts.set(comment.platform, (counts.get(comment.platform) || 0) + 1));
  const max = Math.max(1, ...counts.values());
  sourceChart.replaceChildren();

  platforms.forEach((platform) => {
    const count = counts.get(platform.id);
    const column = document.createElement("button");
    column.type = "button";
    column.className = `bar-column${filters.source === platform.id ? " active" : ""}`;
    column.setAttribute("aria-label", t("sourceCountAria", { name: platform.name, count }));
    column.title = t("sourceCountTitle", { name: platform.name, count });
    const bar = document.createElement("span");
    bar.style.setProperty("--bar", `${Math.max(4, (count / max) * 75)}%`);
    const label = document.createElement("b");
    label.textContent = platform.short;
    const number = document.createElement("em");
    number.textContent = String(count);
    column.append(bar, label, number);
    column.addEventListener("click", () => {
      filters.source = filters.source === platform.id ? null : platform.id;
      renderDashboard();
    });
    sourceChart.append(column);
  });
}

function renderTrend(dateComments) {
  const days = getSelectedDays();
  const bins = Array.from({ length: 8 }, () => 0);
  const now = Date.now();
  dateComments.forEach((comment) => {
    const ageInDays = (now - comment.createdAt) / (24 * 60 * 60 * 1000);
    const index = Math.min(7, Math.max(0, Math.floor(((days - ageInDays) / days) * 8)));
    bins[index] += 1;
  });

  const max = Math.max(1, ...bins);
  const points = bins.map((count, index) => ({
    x: (index / (bins.length - 1)) * 600,
    y: 145 - (count / max) * 115
  }));
  const line = points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  trendLine.setAttribute("d", line);
  trendArea.setAttribute("d", `${line} L600 160 L0 160 Z`);

  const labels = [];
  for (let index = 0; index < 5; index += 1) {
    const date = new Date(now - (days * (4 - index) / 4) * 24 * 60 * 60 * 1000);
    labels.push(date.toLocaleDateString(currentLanguage === "tr" ? "tr-TR" : "en-US", { day: "numeric", month: "short" }));
  }
  trendAxis.replaceChildren(...labels.map((text) => {
    const label = document.createElement("span");
    label.textContent = text;
    return label;
  }));
}

function renderAccounts() {
  accountGrid.replaceChildren();
  platforms.filter((platform) => platform.id !== "datavex" && platform.id !== "youtube").forEach((platform) => {
    const connected = connectedAccounts.has(platform.id);
    const item = document.createElement("div");
    item.className = "account-item";
    const mark = document.createElement("span");
    mark.className = "account-mark";
    mark.textContent = platform.mark;
    const info = document.createElement("div");
    info.className = "account-info";
    const name = document.createElement("strong");
    name.textContent = platform.name;
    const handle = document.createElement("span");
    handle.textContent = connected ? platform.handle : t("accountNotConnected");
    info.append(name, handle);
    const toggle = document.createElement("button");
    toggle.className = `account-toggle${connected ? " connected" : ""}`;
    toggle.type = "button";
    toggle.textContent = connected ? t("demoDisconnect") : t("demoConnect");
    toggle.setAttribute("aria-label", connected
      ? t("accountDisconnectAria", { name: platform.name })
      : t("accountConnectAria", { name: platform.name }));
    toggle.addEventListener("click", () => {
      if (connectedAccounts.has(platform.id)) {
        connectedAccounts.delete(platform.id);
        showToast(t("demoAccountDisconnected", { name: platform.name }));
      } else {
        connectedAccounts.add(platform.id);
        showToast(t("demoAccountConnected", { name: platform.name }));
      }
      saveAccounts();
      renderAccounts();
    });
    item.append(mark, info, toggle);
    accountGrid.append(item);
  });
  syncButton.disabled = connectedAccounts.size === 0;
  syncButton.textContent = connectedAccounts.size
    ? t("addDemoCommentsCount", { count: connectedAccounts.size })
    : t("addDemoComments");
  manageAccountsButton.textContent = t("accountsConnectedCount", { count: connectedAccounts.size });
}

function renderYoutubeConnection(data) {
  const channels = Array.isArray(data.channels) ? data.channels : [];
  const connected = Boolean(data.connected && channels.length);
  youtubeConnectButton.disabled = !data.configured || connected;
  youtubeConnectButton.hidden = connected;
  youtubeSyncButton.disabled = !connected;
  youtubeDisconnectButton.hidden = !data.connected;
  youtubeChannelSelect.hidden = !connected || channels.length < 2;
  youtubeChannelSelect.replaceChildren(...channels.map((channel) => {
    const option = document.createElement("option");
    option.value = channel.id;
    option.textContent = channel.title;
    return option;
  }));

  if (!data.configured) {
    youtubeStatus.textContent = t("youtubeSetupMissing");
  } else if (connected) {
    const label = channels.length === 1 ? channels[0].title : t("youtubeChannelsConnected", { count: channels.length });
    youtubeStatus.textContent = t("youtubeConnected", { name: label });
  } else if (data.connected) {
    youtubeStatus.textContent = t("youtubeNoChannel");
  } else {
    youtubeStatus.textContent = t("youtubeReady");
  }
}

async function refreshYoutubeConnection() {
  if (location.protocol === "file:") {
    youtubeStatus.textContent = t("youtubeStartBackend");
    youtubeConnectButton.disabled = true;
    youtubeSyncButton.disabled = true;
    return;
  }

  try {
    const response = await fetch("/api/youtube/status", { credentials: "same-origin" });
    if (!response.ok) throw new Error(t("youtubeBackendMissing"));
    renderYoutubeConnection(await response.json());
  } catch (error) {
    youtubeStatus.textContent = t("backendUnavailable");
    youtubeConnectButton.disabled = true;
    youtubeSyncButton.disabled = true;
  }
}

async function syncYoutubeComments() {
  youtubeSyncButton.disabled = true;
  try {
    const channelId = youtubeChannelSelect.value;
    const query = channelId ? `?channelId=${encodeURIComponent(channelId)}` : "";
    const response = await fetch(`/api/youtube/comments${query}`, { credentials: "same-origin" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || t("youtubeSyncFailed"));

    const knownIds = new Set(comments.map((comment) => comment.id));
    const incoming = result.comments
      .filter((comment) => !knownIds.has(comment.id))
      .map((comment) => ({
        ...comment,
        sentiment: analyzeComment(comment.text),
        isNew: true,
        isDemo: false,
        isSeed: false,
        autoReplyText: autoReplyToggle.checked ? createDemoReply(analyzeComment(comment.text)) : "",
        replyMode: "demo"
      }));

    comments.push(...incoming);
    saveComments();
    renderDashboard();
    showToast(incoming.length
      ? t("youtubeCommentsAdded", { count: incoming.length })
      : t("youtubeNoNewComments"));
  } catch (error) {
    console.error("DATAVEX could not sync YouTube comments:", error);
    showToast(error.message || t("youtubeSyncFailed"));
  } finally {
    await refreshYoutubeConnection();
  }
}

function renderDashboard() {
  const dateComments = getDateFilteredComments();
  mentionCount.textContent = t("commentsCount", { count: dateComments.length });
  trendTotal.textContent = String(dateComments.length);
  const priorityTotal = dateComments.filter(isPriorityComment).length;
  priorityCount.textContent = String(priorityTotal);
  priorityToggle.setAttribute("aria-label", t("priorityCountAria", { count: priorityTotal }));
  priorityToggle.setAttribute("aria-pressed", String(filters.priority));
  priorityToggle.classList.toggle("active", filters.priority);
  renderSources(dateComments);
  renderTrend(dateComments);
  renderSentimentImpact(dateComments);
  renderMentions();
}

function escapeCsvValue(value) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function exportVisibleCsv() {
  const visible = getVisibleComments();
  if (!visible.length) {
    showToast(t("exportNothing"));
    return;
  }
  const rows = [[
    t("csvDate"),
    t("csvPlatform"),
    t("csvAuthor"),
    t("csvSentiment"),
    t("csvTopic"),
    t("csvPriority"),
    t("csvComment"),
    t("csvReply"),
    t("csvApproved")
  ]];
  visible.forEach((comment) => {
    rows.push([
      new Date(comment.createdAt).toISOString(),
      platforms.find((platform) => platform.id === comment.platform)?.name || comment.platform,
      comment.author,
      sentimentLabel(comment.sentiment),
      getTopicLabel(getCommentTopic(comment.text)),
      isPriorityComment(comment) ? t("yes") : t("no"),
      comment.text,
      comment.autoReplyText ? (comment.replyMode === "demo" ? createDemoReply(comment.sentiment) : comment.autoReplyText) : "",
      comment.replyApproved ? t("yes") : t("no")
    ]);
  });
  const csv = "\uFEFF" + rows.map((row) => row.map(escapeCsvValue).join(",")).join("\r\n");
  try {
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `datavex-comments-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t("csvExported"));
  } catch (error) {
    console.error("DATAVEX CSV export failed:", error);
    showToast(t("csvExportFailed"));
  }
}

function renderTeamMembers() {
  teamMembersContainer.replaceChildren();
  teamMembers.forEach((member) => {
    const item = document.createElement("div");
    item.className = "team-member";
    const avatar = document.createElement("span");
    avatar.className = "team-member-avatar";
    avatar.textContent = member.name.slice(0, 1).toLocaleUpperCase(currentLanguage);
    const info = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = member.name;
    const role = document.createElement("small");
    role.textContent = member.role === "owner"
      ? t("roleOwner")
      : member.role === "analyst"
        ? t("roleAnalyst")
        : t("roleViewer");
    info.append(name, role);
    item.append(avatar, info);
    teamMembersContainer.append(item);
  });
}

function createAddedComment(text, author, platformId, sentiment, prefix, textEn = "") {
  return {
    id: `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    author,
    platform: platformId,
    text,
    textEn,
    sentiment,
    createdAt: Date.now(),
    isNew: true,
    isDemo: prefix === "sync" || prefix === "stream",
    isStream: prefix === "stream",
    autoReplyText: (prefix === "sync" || prefix === "stream") && autoReplyToggle.checked
      ? createDemoReply(sentiment)
      : "",
    replyMode: "demo"
  };
}

function addDemoStreamComment() {
  const sourceIds = Object.keys(demoReplies);
  const platformId = sourceIds[demoStreamIndex % sourceIds.length];
  const platform = platforms.find((item) => item.id === platformId);
  const replySet = demoReplies[platformId];
  const incoming = replySet[Math.floor(demoStreamIndex / sourceIds.length) % replySet.length];
  const comment = createAddedComment(
    incoming.text,
    `${platform.name} ${t("demoStreamAuthor")}`,
    platformId,
    incoming.sentiment,
    "stream",
    incoming.textEn
  );
  comments.push(comment);
  demoStreamIndex += 1;

  const streamComments = comments.filter((item) => item.isStream);
  if (streamComments.length > 200) {
    comments.splice(comments.indexOf(streamComments[0]), 1);
  }
  renderDashboard();
}

function updateDemoStreamUi(enabled) {
  streamStatus.classList.toggle("paused", !enabled);
  streamStatusText.textContent = t(enabled ? "streamOn" : "streamPaused");
  streamToggle.textContent = t(enabled ? "pauseStream" : "resumeStream");
  streamToggle.setAttribute("aria-label", t(enabled ? "streamPauseLabel" : "streamResumeLabel"));
  streamToggle.setAttribute("aria-pressed", String(enabled));
}

function startDemoStream() {
  window.clearInterval(demoStreamTimer);
  addDemoStreamComment();
  demoStreamTimer = window.setInterval(addDemoStreamComment, 60 * 1000);
  localStorage.setItem("datavex-demo-stream", "running");
  updateDemoStreamUi(true);
}

openComposerButton.addEventListener("click", () => {
  composer.hidden = !composer.hidden;
  if (!composer.hidden) {
    composer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    input.focus({ preventScroll: true });
  }
});

input.addEventListener("input", () => {
  charCount.textContent = `${input.value.length} / 1000`;
});

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  comments.push(createAddedComment(text, t("demoFeedbackPrefix"), "datavex", analyzeComment(text), "user"));
  saveComments();
  input.value = "";
  charCount.textContent = "0 / 1000";
  composer.hidden = true;
  renderDashboard();
  showToast(t("commentAnalyzed"));
});

periodSelect.addEventListener("change", renderDashboard);

document.querySelectorAll(".impact-stat").forEach((button) => {
  button.addEventListener("click", () => {
    const sentiment = button.dataset.sentiment;
    filters.sentiment = filters.sentiment === sentiment ? null : sentiment;
    renderDashboard();
  });
});

document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".main-nav .nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

streamToggle.addEventListener("click", () => {
  if (demoStreamTimer) {
    window.clearInterval(demoStreamTimer);
    demoStreamTimer = null;
    localStorage.setItem("datavex-demo-stream", "paused");
    updateDemoStreamUi(false);
    return;
  }
  startDemoStream();
  showToast(t("streamResumed"));
});

autoReplyToggle.addEventListener("change", () => {
  localStorage.setItem("datavex-auto-reply", autoReplyToggle.checked ? "on" : "off");
  updateAiStatus();
});

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  localStorage.setItem("datavex-language", currentLanguage);
  applyLanguage();
  updateAiStatus();
  renderAccounts();
  renderSavedViews();
  renderTeamMembers();
  renderDashboard();
  updateDemoStreamUi(Boolean(demoStreamTimer));
  refreshYoutubeConnection();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showToast(t("contactDemoNotSent"));
});

insertEmailAtButton.addEventListener("click", () => {
  contactEmailInput.value += "@";
  contactEmailInput.focus();
  contactEmailInput.dispatchEvent(new Event("input", { bubbles: true }));
});

contactEmailInput.addEventListener("keydown", (event) => {
  if (!event.ctrlKey || !event.altKey || event.code !== "KeyQ") return;
  event.preventDefault();
  const inserted = document.execCommand("insertText", false, "@");
  if (!inserted) {
    contactEmailInput.value += "@";
    contactEmailInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

manageAccountsButton.addEventListener("click", () => {
  accountsPanel.hidden = !accountsPanel.hidden;
  manageAccountsButton.setAttribute("aria-expanded", String(!accountsPanel.hidden));
  if (!accountsPanel.hidden) {
    accountsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    refreshYoutubeConnection();
  }
});

syncButton.addEventListener("click", () => {
  if (connectedAccounts.size === 0) {
    showToast(t("connectDemoFirst"));
    return;
  }
  let added = 0;
  connectedAccounts.forEach((platformId) => {
    const platform = platforms.find((item) => item.id === platformId);
    const replies = demoReplies[platformId];
    if (!platform || !replies) return;
    const reply = replies[Math.floor(Math.random() * replies.length)];
    comments.push(createAddedComment(
      reply.text,
      `${platform.name} ${t("demoAccountAuthor")}`,
      platformId,
      reply.sentiment,
      "sync",
      reply.textEn
    ));
    added += 1;
  });
  if (added === 0) {
    showToast(t("noDemoAccounts"));
    return;
  }
  saveComments();
  renderDashboard();
  showToast(t("demoCommentsAdded", { count: added }));
});

youtubeConnectButton.addEventListener("click", () => {
  window.location.assign("/api/youtube/connect");
});

youtubeSyncButton.addEventListener("click", syncYoutubeComments);

youtubeDisconnectButton.addEventListener("click", async () => {
  youtubeDisconnectButton.disabled = true;
  try {
    const response = await fetch("/api/youtube/disconnect", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" }
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || t("cannotDisconnectYoutube"));
    showToast(result.revocationWarning
      ? t("youtubeDisconnectedWarning")
      : t("youtubeDisconnected"));
    await refreshYoutubeConnection();
  } catch (error) {
    console.error("DATAVEX could not disconnect YouTube:", error);
    showToast(error.message || t("cannotDisconnectYoutube"));
  } finally {
    youtubeDisconnectButton.disabled = false;
  }
});

clearFiltersButton.addEventListener("click", () => {
  filters.source = null;
  filters.sentiment = null;
  filters.topic = null;
  filters.priority = false;
  filters.status = null;
  filters.search = "";
  topicFilter.value = "";
  statusFilter.value = "";
  commentSearch.value = "";
  priorityToggle.setAttribute("aria-pressed", "false");
  renderDashboard();
});

commentSearch.addEventListener("input", () => {
  filters.search = commentSearch.value;
  renderDashboard();
});

statusFilter.addEventListener("change", () => {
  filters.status = statusFilter.value || null;
  renderDashboard();
});

topicFilter.addEventListener("change", () => {
  filters.topic = topicFilter.value || null;
  renderDashboard();
});

priorityToggle.addEventListener("click", () => {
  filters.priority = !filters.priority;
  renderDashboard();
});

saveViewButton.addEventListener("click", () => {
  const name = savedViewName.value.trim();
  if (!name) {
    showToast(t("viewNameRequired"));
    savedViewName.focus();
    return;
  }
  if (savedViews.some((view) => view.name.toLocaleLowerCase(currentLanguage) === name.toLocaleLowerCase(currentLanguage))) {
    showToast(t("viewAlreadyExists"));
    return;
  }
  savedViews.push({
    id: `view-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    period: getSelectedDays(),
    filters: { ...filters }
  });
  saveSavedViews();
  savedViewName.value = "";
  renderSavedViews();
  showToast(t("viewSaved"));
});

savedViewSelect.addEventListener("change", () => {
  deleteViewButton.disabled = !savedViewSelect.value;
});

deleteViewButton.addEventListener("click", () => {
  const index = savedViews.findIndex((view) => view.id === savedViewSelect.value);
  if (index < 0) {
    showToast(t("viewSelectionRequired"));
    return;
  }
  savedViews.splice(index, 1);
  saveSavedViews();
  savedViewSelect.value = "";
  renderSavedViews();
  showToast(t("viewDeleted"));
});

savedViewSelect.addEventListener("dblclick", () => {
  const view = savedViews.find((item) => item.id === savedViewSelect.value);
  if (view) applySavedView(view);
});

savedViewSelect.addEventListener("change", () => {
  const view = savedViews.find((item) => item.id === savedViewSelect.value);
  deleteViewButton.disabled = !view;
  if (view) applySavedView(view);
});

exportCsvButton.addEventListener("click", exportVisibleCsv);

exportPdfButton.addEventListener("click", () => {
  const visible = getVisibleComments();
  if (!visible.length) {
    showToast(t("exportNothing"));
    return;
  }
  printReportMeta.textContent = t("printReportMeta", {
    date: new Date().toLocaleDateString(currentLanguage === "tr" ? "tr-TR" : "en-US"),
    count: visible.length,
    filters: activeFilters.textContent
  });
  showToast(t("pdfPrintHint"));
  window.setTimeout(() => window.print(), 100);
});

teamButton.addEventListener("click", () => {
  teamPanel.hidden = !teamPanel.hidden;
  teamButton.setAttribute("aria-expanded", String(!teamPanel.hidden));
});

teamForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = teamMemberName.value.trim();
  if (!name) {
    teamMemberName.focus();
    showToast(t("teamMemberRequired"));
    return;
  }
  teamMembers.push({
    name,
    role: teamMemberRole.value === "viewer" ? "viewer" : "analyst"
  });
  teamMemberName.value = "";
  renderTeamMembers();
  showToast(t("teamMemberAdded"));
});

document.querySelectorAll(".more-button").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(t("chartInfoToast"));
  });
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  themeButton.setAttribute("aria-label", isDark ? t("themeToColor") : t("themeToMono"));
  localStorage.setItem("datavex-theme", isDark ? "mono" : "color");
  themeColor.content = isDark ? "#111111" : "#f5bfe2";
});

if (["mono", "dark"].includes(localStorage.getItem("datavex-theme"))) {
  document.body.classList.add("dark-theme");
  themeColor.content = "#111111";
}

currentYear.textContent = String(new Date().getFullYear());
applyLanguage();
updateAiStatus();
renderAccounts();
renderSavedViews();
renderTeamMembers();
renderDashboard();
refreshYoutubeConnection();
if (demoStreamEnabled) {
  startDemoStream();
} else {
  updateDemoStreamUi(false);
}

const youtubeResult = new URLSearchParams(location.search).get("youtube");
if (youtubeResult) {
  const messages = {
    connected: t("youtubeResultConnected"),
    no_channel: t("youtubeResultNoChannel"),
    denied: t("youtubeResultDenied"),
    state_error: t("youtubeStateError"),
    connect_error: t("youtubeConnectError"),
    setup_required: t("youtubeSetupRequired")
  };
  showToast(messages[youtubeResult] || t("youtubeResultGeneric"));
  history.replaceState(null, "", `${location.pathname}${location.hash}`);
}

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("DATAVEX çevrimdışı desteği yüklenemedi:", error);
    });
  });
}
