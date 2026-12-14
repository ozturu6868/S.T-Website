// Erişilebilirlik testi: derlenmiş site yerel önizleme sunucusunda açılır,
// her sayfa mobil ve masaüstü genişlikte axe ile WCAG 2.2 AA kurallarına göre denetlenir.
// Chrome yolu: CHROME_PATH ortam değişkeni; yoksa sistemdeki Chrome kullanılır.
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';

const SAYFALAR = ['/', '/404.html'];
const GENISLIKLER = [
  { ad: 'mobil', width: 390, height: 844 },
  { ad: 'masaüstü', width: 1440, height: 900 },
];
const ETIKETLER = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const sunucu = await preview({ root: process.cwd(), logLevel: 'error', server: { port: 4330 } });
const tarayici = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);

let hataSayisi = 0;
try {
  for (const g of GENISLIKLER) {
    const baglam = await tarayici.newContext({ viewport: { width: g.width, height: g.height } });
    const sayfa = await baglam.newPage();
    for (const yol of SAYFALAR) {
      await sayfa.goto(`http://localhost:4330${yol}`);
      const sonuc = await new AxeBuilder({ page: sayfa }).withTags(ETIKETLER).analyze();
      for (const ihlal of sonuc.violations) {
        hataSayisi++;
        console.error(`✗ ${yol} (${g.ad}) ${ihlal.id}: ${ihlal.help}`);
        for (const dugum of ihlal.nodes) console.error(`    ${dugum.target.join(' ')}`);
      }
      if (sonuc.violations.length === 0) console.log(`✓ ${yol} (${g.ad})`);
    }
    await baglam.close();
  }
} finally {
  await tarayici.close();
  await sunucu.stop();
}

if (hataSayisi > 0) {
  console.error(`\n${hataSayisi} erişilebilirlik ihlali bulundu.`);
  process.exit(1);
}
