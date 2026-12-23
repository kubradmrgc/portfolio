# Sprint Faz 3 — Google Stitch UI Altyapısı

> **Arşiv:** Bu plan uygulanmadı. Stitch tabanlı koyu tasarımın yerini pastel tonlu, yumuşak/kişisel yeniden tasarım aldı. Güncel tasarım sistemi `src/styles/tokens.css` ve `src/components/ui/` altında, kullanım rehberi `README.md` içinde.

**Proje:** Kübra Demirgüç Portfolio  
**Sprint süresi:** 2 hafta (10 iş günü)  
**Hedef:** Google Stitch’ten gelen tasarımları sorunsuz entegre edebilecek dinamik, token-tabanlı UI altyapısı  
**Mevcut durum:** Faz 1–2 tamamlandı (Next.js, i18n, content JSON, sade UI)  
**Stitch:** [stitch.withgoogle.com](https://stitch.withgoogle.com) — export: HTML/Tailwind, React, ZIP, DESIGN.md, MCP

---

## Sprint hedefi (tek cümle)

> Stitch’te tasarlanan ekranlar; design token’lara, UI primitive’lere ve sayfa slot’larına oturacak şekilde entegre edilebilir hale gelsin — içerik (`content/`) ve i18n (`messages/`) kod değiştirmeden çalışmaya devam etsin.

---

## Neden bu altyapı?

Stitch doğrudan sayfa kodu üretir; projeye yapıştırılırsa:

- TR/EN routing kırılır
- `content/*.json` bağlantıları kopar
- Dark mode ve tema tutarsız olur
- Her Stitch güncellemesinde tüm sayfa yeniden yazılır

**Çözüm:** Stitch → **görsel katman** | Next.js → **veri + routing + mantık**

```
┌─────────────────────────────────────────┐
│  Google Stitch (tasarım + prototip)      │
│  Export: Tailwind / React / DESIGN.md    │
└──────────────────┬──────────────────────┘
                   ▼
┌─────────────────────────────────────────┐
│  designs/stitch/  (ham export arşivi)    │
└──────────────────┬──────────────────────┘
                   ▼
┌─────────────────────────────────────────┐
│  Design Tokens (CSS variables)           │
│  src/styles/tokens.css                   │
└──────────────────┬──────────────────────┘
                   ▼
┌─────────────────────────────────────────┐
│  UI Primitives (Button, Card, Section…)  │
│  src/components/ui/                        │
└──────────────────┬──────────────────────┘
                   ▼
┌─────────────────────────────────────────┐
│  Feature + Page Shells                   │
│  src/components/features/ + app/[locale]/ │
└──────────────────┬──────────────────────┘
                   ▼
┌─────────────────────────────────────────┐
│  Content + i18n (değişmez)               │
│  content/ + messages/                    │
└─────────────────────────────────────────┘
```

---

## Sprint backlog (6 epic)

| # | Epic | Süre | Öncelik |
|---|------|------|---------|
| E1 | Design token sistemi | 2 gün | P0 |
| E2 | Stitch export pipeline | 1 gün | P0 |
| E3 | UI primitive refactor | 2 gün | P0 |
| E4 | Motion & etkileşim altyapısı | 2 gün | P1 |
| E5 | Sayfa shell’leri (Stitch-ready) | 2 gün | P0 |
| E6 | Stitch entegrasyonu (ilk ekranlar) | 3 gün | P1 |

---

## E1 — Design Token Sistemi (Gün 1–2)

### Amaç
Stitch’ten gelen renk/font/spacing değerlerini tek yerden yönetmek.

### Görevler

- [ ] `src/styles/tokens.css` oluştur — semantic token’lar:
  ```css
  /* Örnek yapı */
  :root {
    --color-primary: ...;
    --color-primary-foreground: ...;
    --color-accent: ...;
    --color-surface: ...;
    --color-surface-elevated: ...;
    --radius-sm / md / lg / xl;
    --shadow-sm / md / lg;
    --spacing-section: ...;
    --font-display: ...;
    --font-body: ...;
    --transition-fast: 150ms ease;
    --transition-base: 250ms ease;
  }
  ```
- [ ] `globals.css` → token’ları `@theme inline` ile Tailwind’e bağla
- [ ] `docs/DESIGN.md` oluştur (Stitch DESIGN.md ile uyumlu format)
- [ ] Dark/light token setleri (`:root` + `.dark`)
- [ ] `src/lib/theme.ts` — token isimleri TypeScript union (tip güvenliği)

### Kabul kriterleri
- [ ] Tüm mevcut component’ler hardcoded renk kullanmıyor
- [ ] Tek dosyadan tema değişince tüm site güncelleniyor
- [ ] Stitch’ten export edilen `DESIGN.md` `docs/DESIGN.md` ile eşleşebiliyor

---

## E2 — Stitch Export Pipeline (Gün 2)

### Amaç
Stitch çıktılarının projede düzenli saklanması ve entegrasyon rehberi.

### Görevler

- [ ] Klasör yapısı:
  ```
  designs/
    stitch/
      exports/          # ZIP / ham HTML buraya
      screens/          # Ekran bazlı: home, projects, about...
      DESIGN.md         # Stitch’ten kopyalanan design system
      integration-log.md  # Hangi export hangi component’e gitti
  ```
- [ ] `docs/STITCH-WORKFLOW.md` — adım adım entegrasyon:
  1. Stitch’te ekran tasarla (5 ekran: Home, Projects, About, Hobbies, Contact)
  2. Export → **React + Tailwind** (veya HTML/Tailwind)
  3. `designs/stitch/exports/` altına kaydet
  4. Token’ları `tokens.css` ile eşleştir
  5. Ham JSX’i primitive’lere parçala — sayfaya yapıştırma
- [ ] `.gitignore` — büyük ZIP’ler opsiyonel ignore
- [ ] (Opsiyonel) Stitch MCP server Cursor’a bağla

### Stitch export ayarları (önerilen)
| Ayar | Değer |
|------|--------|
| Framework | React + Tailwind |
| Tema | Light + Dark varyant |
| Ekranlar | Home, Projects, About, Hobbies, Contact |
| Dil | İngilizce placeholder (i18n kodda kalır) |

### Kabul kriterleri
- [ ] Export klasörü ve workflow dokümanı hazır
- [ ] En az 1 Stitch export arşivlendi (referans)

---

## E3 — UI Primitive Refactor (Gün 3–4)

### Amaç
Stitch bileşenlerinin oturacağı esnek, variant-driven UI katmanı.

### Görevler

- [ ] `Button` → variant sistemi genişlet:
  - `primary | secondary | ghost | accent | outline`
  - `size: sm | md | lg`
  - `loading`, `icon` slot desteği
- [ ] `Card` → `elevated | bordered | glass | gradient` variant
- [ ] Yeni primitive’ler:
  - `AnimatedSection` — scroll reveal wrapper
  - `GradientText` — hero başlık vurgusu
  - `IconBadge` — teknoloji / skill rozetleri
  - `PageHeader` — sayfa üst başlık + açıklama
  - `GlowCard` — proje kartı hover efekti
- [ ] `src/components/ui/index.ts` — barrel export
- [ ] `cn()` + `cva` (class-variance-authority) ekle — variant yönetimi

### Kabul kriterleri
- [ ] Stitch’ten gelen bir buton/kart stili en fazla 1 variant eklemesiyle oturuyor
- [ ] Mevcut sayfalar kırılmadan çalışıyor

---

## E4 — Motion & Etkileşim Altyapısı (Gün 5–6)

### Amaç
Canlı, dinamik his — Stitch statik export’un ötesine geçmek.

### Görevler

- [ ] `framer-motion` kur
- [ ] `src/lib/motion.ts` — paylaşılan animasyon preset’leri:
  ```ts
  fadeInUp, staggerContainer, scaleOnHover, pageTransition
  ```
- [ ] `src/components/motion/`:
  - `FadeIn.tsx`
  - `StaggerChildren.tsx`
  - `HoverLift.tsx`
- [ ] `prefers-reduced-motion` desteği — erişilebilirlik
- [ ] Hero, ProjectCard, nav link hover — ilk motion uygulaması

### Kabul kriterleri
- [ ] Animasyonlar token transition sürelerini kullanıyor
- [ ] `prefers-reduced-motion: reduce` aktifken animasyon kapalı
- [ ] Lighthouse Performance 85+ korunuyor

---

## E5 — Sayfa Shell’leri (Gün 7–8)

### Amaç
Her sayfa için Stitch’in dolduracağı sabit yapı (slot pattern).

### Görevler

- [ ] Sayfa shell component’leri:
  ```
  src/components/shells/
    HomeShell.tsx
    ProjectsShell.tsx
    AboutShell.tsx
    HobbiesShell.tsx
    ContactShell.tsx
  ```
- [ ] Shell pattern:
  ```tsx
  // Sayfa sadece veri + shell çağırır
  export default async function HomePage() {
    const data = getFeaturedProjects();
    return <HomeShell projects={data} locale={locale} />;
  }
  ```
- [ ] `app/[locale]/*/page.tsx` dosyalarını ince tut (≤15 satır)
- [ ] Layout: Header/Footer Stitch redesign’e hazır — `variant` prop

### Kabul kriterleri
- [ ] Stitch’ten gelen Home layout’u `HomeShell` içine taşınabilir
- [ ] i18n ve content bağlantıları shell üzerinden çalışıyor

---

## E6 — İlk Stitch Entegrasyonu (Gün 9–10)

### Amaç
Stitch tasarımını canlıya almak — pilot ekran: **Home + Projects**.

### Görevler

#### Stitch’te tasarla (senin işin)
Prompt önerisi (Home):
```
Modern developer portfolio hero for Kübra Demirgüç, Software Engineer.
Dark theme with vibrant accent (electric blue or magenta).
Bold typography, gradient text on name, floating project cards,
glassmorphism nav, subtle grid background. Professional but energetic.
Mobile-first. TR/EN language switcher top right.
```

#### Geliştirme (sprint sonu)
- [ ] Stitch Home export → token eşleştir → `HomeShell` güncelle
- [ ] Stitch Projects grid → `ProjectCard` + `ProjectsShell` güncelle
- [ ] Görseller: proje kartlarına gerçek screenshot veya Stitch mockup
- [ ] Responsive test: 375px, 768px, 1280px
- [ ] TR/EN dil değiştirici Stitch header ile uyumlu
- [ ] Build + Lighthouse kontrol

### Kabul kriterleri
- [ ] Ana sayfa Stitch tasarımına yakın görünüyor
- [ ] Projeler sayfası dinamik (`content/projects.json`)
- [ ] Dark/light toggle çalışıyor
- [ ] `npm run build` hatasız

---

## Günlük plan (10 gün)

| Gün | Odak | Çıktı |
|-----|------|-------|
| 1 | E1 token’lar | `tokens.css` + `DESIGN.md` |
| 2 | E1 bitir + E2 pipeline | Token migration, `designs/stitch/` |
| 3 | E3 Button, Card refactor | `cva` variant sistemi |
| 4 | E3 yeni primitive’ler | AnimatedSection, PageHeader… |
| 5 | E4 framer-motion kurulum | motion preset’ler |
| 6 | E4 ilk animasyonlar | Hero + kart hover |
| 7 | E5 HomeShell + AboutShell | Slot pattern |
| 8 | E5 kalan shell’ler | 5 sayfa shell hazır |
| 9 | E6 Stitch Home entegrasyonu | Canlı hero |
| 10 | E6 Projects + QA | Sprint review |

---

## Stitch ↔ Proje eşleme tablosu

| Stitch ekranı | Proje dosyası | Veri kaynağı |
|---------------|---------------|--------------|
| Home / Hero | `HomeShell.tsx` | `site-config.json` |
| Featured Projects | `HomeShell` + `ProjectCard` | `projects.json` |
| Projects grid | `ProjectsShell.tsx` | `projects.json` |
| About | `AboutShell.tsx` | `site-config` + `experience` + `education` |
| Hobbies | `HobbiesShell.tsx` | `hobbies.json` |
| Contact | `ContactShell.tsx` | `site-config.social` + email |
| Navigation | `Header.tsx` | `messages/*.json` |
| Footer | `Footer.tsx` | `site-config` |

---

## Teknik kararlar (sprint boyunca sabit)

| Karar | Seçim | Gerekçe |
|-------|--------|---------|
| Animasyon | framer-motion | Stitch + React uyumu |
| Variant yönetimi | cva + tailwind-merge | Stitch class’larını temiz merge |
| Token formatı | CSS variables | Stitch Tailwind export uyumu |
| Stitch export | React + Tailwind | Mevcut stack ile aynı |
| İçerik | JSON (değişmez) | Stitch sadece görünüm |
| i18n | next-intl (değişmez) | Stitch metinleri placeholder |

---

## Riskler & önlemler

| Risk | Önlem |
|------|--------|
| Stitch export hardcoded metin | Shell’de `{t('key')}` kullan, Stitch metnini kopyalama |
| Performans düşüşü (animasyon) | Lazy motion, `reduce-motion` |
| Token uyumsuzluğu | Önce `DESIGN.md` eşleştir, sonra component |
| Stitch React export kırık | HTML/Tailwind export + manuel primitive map |
| Her redesign’de sıfırdan yazma | Shell + token; sadece shell/CSS güncelle |

---

## Definition of Done (sprint)

- [ ] `tokens.css` + `docs/DESIGN.md` mevcut
- [ ] `designs/stitch/` pipeline kurulu
- [ ] UI primitive’ler variant-driven
- [ ] Motion altyapısı + `prefers-reduced-motion`
- [ ] 5 sayfa shell component’i hazır
- [ ] Home + Projects Stitch tasarımı entegre
- [ ] TR/EN, dark/light, content JSON çalışıyor
- [ ] `npm run build` başarılı
- [ ] README’de Stitch workflow linki

---

## Sprint sonrası (Faz 3.1)

- About, Hobbies, Contact Stitch entegrasyonu
- Proje kartlarına gerçek screenshot
- Scroll-driven animasyonlar (GSAP veya motion scroll)
- Custom cursor / micro-interactions (opsiyonel)
- Vercel deploy + `NEXT_PUBLIC_SITE_URL`

---

## Hemen başla — Bugün (Gün 0)

1. [stitch.withgoogle.com](https://stitch.withgoogle.com) → giriş yap
2. Yeni proje: **"Kubra Portfolio"**
3. 5 ekran üret: Home, Projects, About, Hobbies, Contact
4. Export → React + Tailwind → `designs/stitch/exports/` kaydet
5. `DESIGN.md` export et → `docs/DESIGN.md` olarak sakla
6. Bana yaz: **"Sprint E1'e başla"** — token altyapısını kodlayalım

---

*Sprint sahibi: Kübra Demirgüç · Altyapı: Next.js 16 + Tailwind 4 + next-intl*
