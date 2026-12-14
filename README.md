# Shift Theory — Kurumsal Tanıtım Sitesi

Shift Theory'nin kurumsal tanıtım sitesinin kaynak kodu.

**Durum:** Geliştirme. Site henüz yayında değil; önizleme yereldir.

## Teknik yapı

| Konu                  | Seçim                                                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Site türü             | Tek sayfa, statik (sunucu tarafında kod yok)                                                                                     |
| Site oluşturma aracı  | [Astro](https://astro.build/)                                                                                                    |
| Ziyaretçi istatistiği | [GoatCounter](https://www.goatcounter.com/), kendi sunucumuzda; çerez kullanmaz, IP adresi saklamaz (yayın aşamasında eklenecek) |
| Dil                   | Türkçe                                                                                                                           |

## Çalıştırma

Gereksinim: Node.js 22 (sürüm `.nvmrc` dosyasında).

```sh
npm ci            # bağımlılıkları kur
npm run dev       # geliştirme sunucusu: http://localhost:4321
npm run build     # statik siteyi dist/ klasörüne derle
npm run preview   # derlenmiş siteyi yerelde aç: http://localhost:4321
npm run format    # kodu biçimlendir (Prettier)
npm run lint      # kod denetimi: biçim, ESLint, Stylelint
npm test          # tüm kontroller
```

`npm test` sırasıyla tür denetimi, kod denetimi, derleme, HTML doğrulama, kırık bağlantı kontrolü, erişilebilirlik testi (axe, WCAG 2.2 AA; mobil ve masaüstü) ve Lighthouse (mobil) çalıştırır. Son ikisi için bilgisayarda Chrome ya da Chromium bulunmalıdır; gerekirse yolu `CHROME_PATH` ile verilir.

**Kalite eşikleri:** Performans ≥ 90 · Erişilebilirlik ≥ 95 · SEO = 100.

## Klasörler

```
src/
├── assets/      yazı tipleri ve optimize edilecek görseller
├── components/  bölüm başına bir bileşen
├── layouts/     sayfa iskeleti (Taban.astro)
├── pages/       index.astro, 404.astro
└── styles/      belirtecler.css (tasarım değişkenleri), genel.css
public/          dokunulmadan kopyalanan dosyalar (favicon)
testler/         erişilebilirlik testi
```

## Katkı kuralları

- `main` korumalıdır; değişiklikler kısa ömürlü bir daldan **PR** ile gelir ve CI yeşil olmadan birleştirilmez.
- İşlem mesajları kısa, Türkçe ve emir kipindedir. Ör. `İlk ekran bileşenini ekle`.
- Bağımlılıklar Dependabot ile haftalık güncellenir.
- Yapay zekâ asistanları için kurallar: [AGENTS.md](AGENTS.md)

## Lisans

- **Kaynak kodu:** [MIT](LICENSE)
- **Metinler, logo ve görseller:** Tüm hakları saklıdır. Ayrıntı: [NOTICE.md](NOTICE.md)
- **Yazı tipleri:** IBM Plex ve Exo 2, SIL Open Font License ([Plex](src/assets/fonts/OFL-lisans-plex.txt), [Exo 2](src/assets/fonts/OFL-lisans-exo2.txt))
