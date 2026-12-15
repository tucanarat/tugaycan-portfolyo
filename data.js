/* ==========================================================
   SİTE BİLGİLERİ VE HABERLER — Düzenlemek için yalnızca bu dosyayı kullanın.
   ========================================================== */

const SITE = {
  name: "Tugay Can",
  role: "Gazeteci | Editör",
  intro: "2017 yılında başladığım gazetecilikte yapay zekâ, kültür ve toplum alanlarına yöneldim. Bir süredir kültür bülteni hazırlıyorum.",
  email: "tucanarat@gmail.com",
  linkedin: "https://tr.linkedin.com/in/tugay-can-a54450227",
  about: [
    "Gazeteciliğe İzmir’de başladım. Yerel bir gazete olan İz Gazete’de muhabirlik ve sayfa editörlüğü yaptım. Kısa bir süre Artı TV’de İzmir muhabiri olarak görev yaptıktan sonra gazeteciliği İstanbul’da sürdürme kararı aldım.",
    "2023 yılının Mart ayından bu yana BirGün gazetesinde internet haber editörü olarak görev yapıyorum."
  ],
  areas: ["Yapay zekâ", "Kültür", "Toplum", "Bülten haberciliği", "İnternet haber editörlüğü"],
  newsletters: {
    text: "Bülten haberciliği ilgi alanlarım arasında bulunuyor. Bir süredir düzenli olarak kültür bülteni yazıyorum.",
    items: [
      {
        name: "Kareli Defter",
        url: "https://okumanotlari.substack.com/",
        image: "https://substackcdn.com/image/fetch/$s_!bHtQ!,w_400,h_400,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5f6f0b09-5521-43de-958f-6f8e47e5460d_768x1024.jpeg",
        label: "Haftalık kültür bülteni",
        description: "Kültür ve sanat gündeminden haftalık notlar."
      },
      {
        name: "Soğuk Servis",
        url: "https://servissoguk.substack.com/",
        image: "https://substackcdn.com/image/fetch/$s_!0DxZ!,w_400,h_400,c_fill,f_auto,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F98cad8b1-945f-4543-9aef-5b293f573165_256x256.png",
        label: "Yavaş habercilik",
        description: "Her Cumartesi Türkiye, her Pazar dünya gündemi."
      }
    ]
  }
};

/* Çalışmalar bölümündeki sekmeler ("Tümü" her zaman başta görünür).
   Haberin "category" değeri buradakilerden biriyse o sekmede de listelenir;
   değilse haber yalnızca "Tümü" sekmesinde görünür (kartta yine kendi kategorisi yazar). */
const CATEGORIES = ["Kültür", "İnfografik"];

/* Yeni haber eklemek için aşağıdaki listeye bir kayıt daha ekleyin.
   "image" boş bırakılırsa ya da görsel yüklenmezse otomatik varsayılan görsel gösterilir.
   Kategori yazısı serbesttir (ör. "Siyaset"); yalnızca yukarıdaki CATEGORIES listesindekiler sekme olur.
   Sıralama otomatik yapılır (en yeni üstte); kayıtların sırası önemli değil. */
const ARTICLES = [
  {
    title: "Kediyi bastonla döverek gözünü kaybetmesine neden olan sanık için tahliye kararı",
    url: "https://www.birgun.net/haber/kediyi-bastonla-doverek-gozunu-kaybetmesine-neden-olan-sanik-icin-tahliye-karari-749886",
    image: "https://static.birgun.net/resim/haber/2026/12/03/kediyi-doverek-gozunu-kaybetmesine-neden-olan-saniga-tahliye.jpg",
    date: "2026-12-03",
    publisher: "BirGün",
    category: "Toplum ve Medya",
    description: "Bandırma'da bir kediyi bastonla döven sanığa 7 ay 15 gün hapis verildi; hükmün açıklanması geri bırakıldı."
  },
  {
    title: "Emniyet doğruladı: İçki içenler polis dronuyla uyarılıyor!",
    url: "https://www.birgun.net/haber/emniyet-dogruladi-icki-icenler-polis-dronuyla-uyariliyor-732022",
    image: "https://static.birgun.net/resim/big-haber/2026/08/31/emniyet-dogruladi-icki-icenler-polis-dronuyla-uyariliyor-1.jpg",
    date: "2026-08-31",
    publisher: "BirGün",
    category: "Toplum ve Medya",
    description: "İstanbul Emniyeti, termal kameralı ve hoparlörlü dronlarla uyarı yapıldığını doğruladı; uygulama kentin 39 ilçesinde sürüyor."
  },
  {
    title: "Son milletvekili geçişlerinin ardından TBMM'de tablo nasıl değişti?",
    url: "https://www.birgun.net/haber/son-milletvekili-gecislerinin-ardindan-tbmm-de-tablo-nasil-degisti-729320",
    image: "https://static.birgun.net/resim/haber/2026/08/14/son-parti-degisimlerinin-ardindan-tbmm-de-tablo-nasil-degisti.png",
    date: "2026-08-14",
    publisher: "BirGün",
    category: "İnfografik",
    description: "Parti değiştiren milletvekilleriyle Meclis'teki sandalye dağılımının 2023 seçiminden bu yana nasıl değiştiği."
  },
  {
    title: "İNTERAKTİF: Çerçeve Yasa oylamasında hangi milletvekili ne oy kullandı?",
    url: "https://www.birgun.net/haber/interaktif-cerceve-yasa-oylamasinda-hangi-milletvekili-ne-oy-kullandi-728675",
    image: "https://static.birgun.net/resim/haber/2026/08/11/cerceve-yasa-milletvekili-detay.jpg",
    date: "2026-08-11",
    publisher: "BirGün",
    category: "İnfografik",
    description: "TBMM'deki oylamada milletvekillerinin tek tek verdiği oyları gösteren interaktif çalışma."
  },
  {
    title: "İstanbul'da yerel seçim sonuçları: Tablo \"yargı süreçleri\" ile terse döndü!",
    url: "https://www.birgun.net/haber/istanbul-da-yerel-secim-sonuclari-tablo-yargi-surecleri-ile-terse-dondu-727171",
    image: "https://static.birgun.net/resim/haber/2026/08/03/istanbul-da-yerel-secim-sonuclari-tablo-yargi-surecleri-ile-terse-dondu-1.jpg",
    date: "2026-08-03",
    publisher: "BirGün",
    category: "İnfografik",
    description: "31 Mart'ta 13 belediye kazanan AKP'nin, yargı süreçleri sonrasında İstanbul'daki belediye sayısı 19'a yükseldi."
  },
  {
    title: "Franco Bifo Berardi’nin “İkinci Geliş”i sansürlendi: Ketebe Yayınları'nın sessizliği sürüyor",
    url: "https://www.birgun.net/haber/franco-bifo-berardinin-ikinci-gelis-i-sansurlendi-ketebe-yayinlari-nin-sessizligi-suruyor-664146",
    image: "https://static.birgun.net/resim/haber/2025/10/27/franco-bifo-berardinin-ikinci-gelis-i-sansurlendi-ketebe-yayinlari-nin-sessizligi-suruyor.jpg",
    date: "2025-10-27",
    publisher: "BirGün",
    category: "Kültür",
    description: "Kitabın çevirmeni, yayınevine gönderdiği metnin kırpıldığını söylüyor; yayınevinden açıklama gelmedi."
  },
  {
    title: "‘Gaziemir’de radyoaktif madde 500 bin ton’",
    url: "https://artigercek.com/guncel/gaziemirde-radyoaktif-madde-500-bin-ton-215877h",
    image: "https://i.artigercek.com/2/1280/720/storage/old/news/191225.jpg",
    date: "2022-06-22",
    publisher: "Artı Gerçek",
    category: "Özel Dosyalar ve Röportajlar",
    description: "Gaziemir Kurşun Fabrikası'nın eski yönetim kurulu üyesi, bölgede temizlendiği söylenenden çok daha fazla radyoaktif madde bulunduğunu öne sürüyor."
  },
  {
    title: "Mülkiyeti İzmir Valiliği'nde! Herkes sağlıkçılar için çözüm ararken...Termal Otel bomboş bekliyor!",
    url: "https://www.izgazete.net/mulkiyeti-izmir-valiliginde-herkes-saglikcilar-icin-cozum-ararkentermal-otel-bombos-bekliyor",
    image: "https://izgazetenet.teimg.com/izgazete-net/images/haberler/2020/04/mulkiyeti_izmir_valiligi_nde_herkes_saglikcilar_icin_cozum_ararkentermal_otel_bombos_bekliyor_h45613_efad0.jpg",
    date: "2020-04-02",
    publisher: "İz Gazete",
    category: "Toplum ve Medya",
    description: "Salgın günlerinde, hastaneye yürüme mesafesindeki 408 yataklı Balçova Termal Oteli sağlık çalışanlarına tahsis edilmedi."
  },
  {
    title: "Atatürk’ün nikahını kıyan müftünün evi satılığa çıkartıldı!",
    url: "https://www.izgazete.net/ataturkun-nikahini-kiyan-muftunun-evi-satiliga-cikartildi",
    image: "https://izgazetenet.teimg.com/izgazete-net/images/haberler/2020/02/ataturkun_nikahini_kiyan_muftunun_evi_satiliga_cikartildi_h43599_c6898.jpg",
    date: "2020-02-05",
    publisher: "İz Gazete",
    category: "Toplum ve Medya",
    description: "Cumhuriyet'in ilk müftüsü Rahmetullah Çelebi Efendi'nin Basmane'deki 200 yıllık evi emlak sitesinde satışa çıktı."
  },
  {
    title: "Yazar Édouard Louis'den Fransa'daki eylemlere destek: “Baskıyla mücadele edebilmenin yolu kalabalık olmak”",
    url: "https://www.birgun.net/haber/yazar-edouard-louis-den-fransa-daki-eylemlere-destek-baskiyla-mucadele-edebilmenin-yolu-kalabalik-olmak-741067",
    image: "https://static.birgun.net/resim/haber/2026/10/18/yazar-edouard-louis-den-fransa-daki-eylemlere-destek-baskiyla-mucadele-edebilmenin-yolu-kalabalik-olmak.jpg",
    date: "2026-10-18",
    publisher: "BirGün",
    category: "Kültür",
    description: "17 Ekim protestolarına katılan yazar, polis şiddeti karşısında tek yolun kalabalık olmak olduğunu söyledi."
  }
];
