# Kübra Demirgüç — Portfolio

Kişisel portfolyo sitesi. Next.js 16, TypeScript, Tailwind CSS 4 ve next-intl ile geliştirildi. Aynı kod iki yerde yayınlanır:

- **Vercel:** [portfolio-three-iota-usi466y0m6.vercel.app](https://portfolio-three-iota-usi466y0m6.vercel.app/tr/)
- **GitHub Pages:** [kubradmrgc.github.io/portfolio](https://kubradmrgc.github.io/portfolio/)

ByteHane kanalları (günlük teknoloji haberleri ve quizler): [Telegram](https://t.me/ByteHaneco) · [WhatsApp](https://whatsapp.com/channel/0029Vb5bFLd4o7qGpWSBJ50Q)

## Özellikler

- TR / EN çok dilli destek (`/tr`, `/en`)
- İçerik JSON dosyalarından yönetilir; kod değiştirmeden proje, deneyim ve beceri eklenebilir
- Her proje için statik olarak üretilen detay sayfası (`/[locale]/projects/[slug]`): ekran görüntüsü galerisi, öne çıkanlar, rol ve ekip bilgisi, önceki/sonraki proje
- Proje sayfasında kategoriye göre filtreleme
- Pastel tonlu, yumuşak formlu tasarım; açık tema varsayılan, koyu tema isteğe bağlı
- Ana sayfada çapraz kurdele şeklinde kayan teknoloji bandı (fareyle üzerine gelince durur)
- Kaydırınca beliren animasyonlar; hareketi azaltma tercihinde tüm animasyonlar kapanır
- Menüde sıraya göre yön değiştiren sayfa geçişleri ve kayan aktif sayfa göstergesi (View Transitions)
- Footer'da canlı durum şeridi ve ByteHane Telegram / WhatsApp kanal linkleri
- SEO: sitemap (proje sayfaları dahil), robots, Open Graph

## Projeler

| Proje | Alan | Durum |
|-------|------|-------|
| Akıllı CVE Analizi | Veri & AI | Tamamlandı |
| Fırat Üniversitesi Mevzuat Asistanı | Veri & AI | Devam ediyor |
| FUBiltag — Karaciğer Metastaz Simülasyonu | Araştırma | Devam ediyor |
| QubIT | Backend | Devam ediyor |
| Aktar Otomasyonu (DevaSoft) | Masaüstü | Tamamlandı |
| Sigorta Veri Ambarı | Veri & AI | Tamamlandı |
| TerraVision | Full Stack | Tamamlandı |
| Taksimetre | Frontend | Tamamlandı |
| ByteHane İçerik Otomasyonu ([Telegram](https://t.me/ByteHaneco) · [WhatsApp](https://whatsapp.com/channel/0029Vb5bFLd4o7qGpWSBJ50Q)) | Veri & AI | Tamamlandı |
| YMH219 Masaüstü Uygulamaları | Masaüstü | Tamamlandı |

Ekran görüntüleri projelerin kendi README'lerinden alındı; en fazla 1600 piksele küçültülüp JPEG'e çevrildi.

## Hızlı başlangıç

```bash
npm install
npm run dev
```

Tarayıcı: [http://localhost:3000](http://localhost:3000)

## İçeriği güncelleme

| Dosya | Ne eklenir |
|-------|------------|
| `content/site-config.json` | Bio, e-posta, sosyal linkler, CV yolu, `currentFocus` (ana sayfadaki "şu an üzerinde çalıştıklarım" projelerinin slug'ları), gruplu beceriler, isteğe bağlı `avatar` |
| `content/projects.json` | Projeler: `slug`, `year`, `status`, `category`, `highlights`, `gallery`, `role`, `team`, `subprojects` |
| `content/experience.json` | Deneyimler; `type`: `work`, `internship`, `bootcamp` veya `certificate` |
| `content/education.json` | Eğitim |
| `content/hobbies.json` | Hobiler (`icon`: `person-standing`, `palette`, `scissors`, `tent`, `book-open`) |
| `messages/tr.json`, `messages/en.json` | Arayüz metinleri |
| `public/projects/<slug>/` | Proje ekran görüntüleri |
| `public/projects/covers/` | Ekran görüntüsü olmayan projeler için SVG kapaklar |
| `public/cv/kubra-demirguc-cv.pdf` | Özgeçmiş PDF (dosya eklenince CV düğmeleri otomatik görünür) |

### Yeni proje eklemek

1. `content/projects.json` içine yeni bir kayıt ekleyin; `slug` benzersiz olmalı.
2. Görselleri `public/projects/<slug>/` altına koyun, `image` ve `gallery` alanlarında bu yolları kullanın.
3. Ana sayfada öne çıkması için `featured: true` verin (ilk 3 gösterilir).

## Tasarım sistemi

- Renk, gölge ve yarıçap token'ları: `src/styles/tokens.css` (`:root` açık, `.dark` koyu tema)
- Fontlar: Fraunces (başlık), Nunito (gövde), JetBrains Mono (etiket); `next/font/google` ile `src/app/layout.tsx` içinde yüklenir
- UI bileşenleri: `src/components/ui/` (`Button`, `Card`, `Badge`, `PageHeader`, `BlobDecor`, `BrushUnderline`, `Reveal`, `TechMarquee`)
- Kayan bant teknolojileri `content/site-config.json` içindeki beceri gruplarından alır (konuşulan diller hariç)
- Sayfa bileşenleri: `src/components/shells/`

## Deploy

`main` dalına her push'ta site hem GitHub Pages'e hem Vercel'e otomatik yayınlanır. `next.config.ts` ortamı algılar:

| Ortam | Çıktı | Kök adres (`/`) | Görseller |
|-------|-------|-----------------|-----------|
| GitHub Pages ve yerel `npm run build` | `output: "export"` ile `out/` klasörüne statik dosyalar | Tarayıcı diline göre `/tr/` veya `/en/` sayfasına yönlendiren statik sayfa | Optimize edilmeden sunulur |
| Vercel (`VERCEL` değişkeni tanımlı) | Next.js'in Vercel çalışma zamanı | Sunucu tarafında `/tr/` yönlendirmesi | Vercel görsel optimizasyonu |

Statik export sunucu gerektiren özellikleri desteklemediği için `proxy.ts` kullanılmaz.

### GitHub Pages

`main` dalına her push'ta `.github/workflows/deploy-pages.yml` siteyi derleyip yayınlar. İş akışı `PAGES_BASE_PATH=/portfolio` verdiği için site `/portfolio` alt yolunda üretilir.

- Repo ayarlarında **Settings → Pages → Source** değeri **GitHub Actions** olmalı.
- `next/image` ve düz `<a>` linkleri alt yolu kendiliğinden eklemez; `public/` altındaki dosyalara giden yollarda `withBasePath()` (`src/lib/utils.ts`) kullanın.

### Vercel

Canlı adres: [portfolio-three-iota-usi466y0m6.vercel.app](https://portfolio-three-iota-usi466y0m6.vercel.app/tr/)

Repo Vercel'e bağlı; ek ayar gerekmez. Site kökte çalışır ve sitemap/Open Graph adresi `VERCEL_PROJECT_PRODUCTION_URL` üzerinden otomatik bulunur. Kendi alan adınızı bağlarsanız `NEXT_PUBLIC_SITE_URL` değişkenini Vercel'de o adresle tanımlayın.

## Proje yapısı

```
content/                         # Tüm içerik (JSON)
messages/                        # UI çevirileri
public/projects/                 # Proje görselleri ve kapaklar
public/cv/                       # CV PDF
src/app/[locale]/                # Sayfalar
src/app/[locale]/projects/[slug] # Proje detay sayfaları
src/components/shells/           # Sayfa bileşenleri
src/components/ui/               # Tasarım sistemi bileşenleri
src/styles/tokens.css            # Tasarım token'ları
```

## Geliştirme fazları

- **Faz 1:** Altyapı ✅
- **Faz 2:** CV, deneyim, eğitim, SEO, deploy hazırlığı ✅
- **Faz 3:** Güncel projeler, yumuşak/kişisel yeniden tasarım, proje detay sayfaları ✅
- **Faz 4:** GitHub Pages + Vercel ikili yayın, README ekran görüntüleriyle yeni projeler (Mevzuat Asistanı, Taksimetre, ByteHane), kayan teknoloji bandı ✅
