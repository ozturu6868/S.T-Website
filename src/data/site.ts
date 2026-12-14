// Sitenin ortak bilgileri: iletişim adresleri ve menü (M5 §1, §7).
export const EPOSTA = 'ozturu68@tutamail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/muzafferumutozturk/';

/** Konu satırı hazır bir mailto: bağlantısı üretir (KK-03: konu "[ST Web] …"). */
export const epostaBaglantisi = (konu: string) =>
  `mailto:${EPOSTA}?subject=${encodeURIComponent(`[ST Web] ${konu}`)}`;

/** Menü. `hazir`: bölüm sayfaya eklendi mi? Eklenmemiş bölüm menüde gösterilmez (ölü bağlantı olmasın; M9). */
const TUM_MENU = [
  { ad: 'Hakkımızda', hedef: '#hakkimizda', hazir: true },
  { ad: 'Çalışmalar', hedef: '#calismalar', hazir: false },
  { ad: 'Yaklaşımımız', hedef: '#yaklasim', hazir: false },
  { ad: 'Bizimle Çalışın', hedef: '#birlikte', hazir: false },
  { ad: 'SSS', hedef: '#sss', hazir: false },
];
export const MENU = TUM_MENU.filter((m) => m.hazir);

/** Bölüm sonu çağrıları için: hedef bölüm sayfada var mı? */
export const bolumHazir = (hedef: string) => TUM_MENU.some((m) => m.hedef === hedef && m.hazir);
