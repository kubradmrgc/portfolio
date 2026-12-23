# Kübra Demirgüç — Portfolio

Kişisel portfolyo sitesi. Next.js 16, TypeScript, Tailwind CSS 4 ve next-intl ile geliştirildi. Statik olarak dışa aktarılır; aynı kod hem GitHub Pages'te ([kubradmrgc.github.io/portfolio](https://kubradmrgc.github.io/portfolio/)) hem Vercel'de çalışır.

## Özellikler

- TR / EN çok dilli destek (`/tr`, `/en`)
- İçerik JSON dosyalarından yönetilir; kod değiştirmeden proje, deneyim ve beceri eklenebilir
- Her proje için statik olarak üretilen detay sayfası (`/[locale]/projects/[slug]`)
- Pastel tonlu, yumuşak formlu tasarım; açık tema varsayılan, koyu tema isteğe bağlı
- Kaydırınca beliren animasyonlar (`prefers-reduced-motion` destekli)
- SEO: sitemap (proje sayfaları dahil), robots, Open Graph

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
- UI bileşenleri: `src/components/ui/` (`Button`, `Card`, `Badge`, `PageHeader`, `BlobDecor`, `BrushUnderline`, `Reveal`)
- Sayfa bileşenleri: `src/components/shells/`

## Deploy

`next.config.ts` içinde `output: "export"` açık; `npm run build` siteyi `out/` klasörüne statik olarak üretir. Statik yayında sunucu olmadığı için `proxy.ts` kullanılmaz; kök adres tarayıcı diline göre `/tr/` veya `/en/` sayfasına yönlendirir.

### GitHub Pages

`main` dalına her push'ta `.github/workflows/deploy-pages.yml` siteyi derleyip yayınlar. İş akışı `PAGES_BASE_PATH=/portfolio` verdiği için site `/portfolio` alt yolunda üretilir.

- Repo ayarlarında **Settings → Pages → Source** değeri **GitHub Actions** olmalı.
- `next/image` ve düz `<a>` linkleri alt yolu kendiliğinden eklemez; `public/` altındaki dosyalara giden yollarda `withBasePath()` (`src/lib/utils.ts`) kullanın.

### Vercel

[vercel.com/new](https://vercel.com/new) üzerinden repoyu içe aktarın; ek ayar gerekmez. Site kökte çalışır ve adres `VERCEL_PROJECT_PRODUCTION_URL` üzerinden otomatik bulunur. Kendi alan adınızı bağlarsanız `NEXT_PUBLIC_SITE_URL` değişkenini o adresle tanımlayın.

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
