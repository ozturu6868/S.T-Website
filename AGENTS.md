# Yapay Zekâ Asistanları İçin Çalışma Kuralları

Bu depo, Shift Theory'nin tek sayfalık, statik, Türkçe tanıtım sitesidir (Astro).

## Kurallar

- **Dil:** Site metinleri ve işlem mesajları Türkçedir. Ziyaretçiye "Siz" diye, resmî tonda hitap edilir.
- **Statik çıktı:** Bağdaştırıcı (adapter), sunucu tarafı kod, veritabanı ve CMS eklenmez.
- **Üçüncü taraf yok:** Dış betik, dış yazı tipi servisi ve gömülü içerik (video, harita, sosyal medya) eklenmez.
- **Performans bütçesi:** Sayfa ≤ ~1 MB · JavaScript ≤ ~50 KB · ilk ekran görseli ≤ ~200 KB · en fazla 3 yazı tipi ailesi (Exo 2 yalnız marka başlığında), 4 dosya.
- **Tasarım:** Renk, boşluk ve yazı değerleri yalnızca `src/styles/belirtecler.css` içindeki değişkenlerden alınır; yeni renk eklenmez. Bu kural Stylelint ile denetlenir; kuralı kapatan yorum (`stylelint-disable`) eklenmez. Kırmızı metin her zaman `--bayrak-acik`. Hareketler `prefers-reduced-motion: no-preference` koşuluna bağlıdır.
- **Erişilebilirlik:** Anlamlı HTML, tek `h1`, klavyeyle kullanım, görünür odak halkası, görsellerde alt metin. İngilizce adlar `lang="en"` ile işaretlenir.
- **İçerik:** Metinler onaylı hâliyle kullanılır; anlamı değiştiren düzenleme yapılmaz. Kişi adı ve belgesiz iddia eklenmez.

## Çalışma akışı

1. `main`'den kısa ömürlü bir dal açın (ör. `bolum/ilk-ekran`).
2. Değişiklikten sonra `npm run format` ve `npm test` çalıştırın; `npm run preview` ile derlenmiş siteye bakın.
3. PR açın; CI yeşil olmadan birleştirilmez.

İşlem mesajı biçimi: kısa, Türkçe, emir kipinde; varsa kayıt numarasıyla. Ör. `İlk ekran bileşenini ekle (M9)`.
