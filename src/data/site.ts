// Sitenin ortak bilgileri: iletişim adresleri ve menü (M5 §1, §7).
export const EPOSTA = 'ozturu68@tutamail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/muzafferumutozturk/';

/** Konu satırı hazır bir mailto: bağlantısı üretir (KK-03: konu "[ST Web] …"). */
export const epostaBaglantisi = (konu: string) =>
  `mailto:${EPOSTA}?subject=${encodeURIComponent(`[ST Web] ${konu}`)}`;

export const MENU = [
  { ad: 'Hakkımızda', hedef: '#hakkimizda' },
  { ad: 'Çalışmalar', hedef: '#calismalar' },
  { ad: 'Yaklaşımımız', hedef: '#yaklasim' },
  { ad: 'Bizimle Çalışın', hedef: '#birlikte' },
  { ad: 'SSS', hedef: '#sss' },
] as const;
