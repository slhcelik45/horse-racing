# 🏇 Horse Racing App

At yarışı simülasyonu — Nuxt 3 + Pinia + TailwindCSS ile geliştirildi.

20 atın rastgele koşularda 6 round boyunca yarıştığı, sonuçların anlık takip edildiği ve sonunda şampiyonun belirlendiği bir uygulama.

---

## Ne Yapıyor?

- **20 at** rastgele kondisyon değerleriyle oluşturuluyor
- **6 round**luk bir yarış programı üretiliyor (her round farklı mesafe)
- Her round'a **10 rastgele at** katılıyor
- Start'a basınca roundlar **otomatik olarak** arka arkaya koşuluyor
- Atlar pistte **gerçek zamanlı animasyonla** hareket ediyor
- Her round bitiminde **2 saniye bekleme** ile sonuçlar gösteriliyor
- 6 round sonunda **puan sistemine göre şampiyon** belirleniyor
- Şampiyon **konfetili modal** ile kutlanıyor 🎉

---

## Proje Yapısı

```
components/
├── common/
│   └── HorseIcon.vue          # At ikonu (Font Awesome + renkli arka plan)
└── sections/
    ├── AppHeader.vue           # Üst bar — Generate & Start butonları
    ├── HorseTable.vue          # 20 atın listesi (isim, kondisyon, renk)
    ├── RaceTrack.vue           # Yarış pisti ve animasyon motoru
    ├── RaceProgram.vue         # 6 round'luk program tablosu
    ├── RaceResults.vue         # Tamamlanan roundların sonuçları
    ├── ResultRow.vue           # Tek bir sonuç satırı (sıralama + at bilgisi)
    └── ChampionModal.vue       # Şampiyon kutlama modalı

tests/
└── store/
    └── race.test.ts            # Store unit testleri
```

---

## Store (Pinia)

Tek bir store var: **`useRaceStore`**

### State

| Alan                | Açıklama                                                        |
| ------------------- | --------------------------------------------------------------- |
| `horses`            | 20 atın listesi                                                 |
| `program`           | 6 round'luk yarış programı                                      |
| `results`           | Tamamlanan roundların sıralama sonuçları                        |
| `status`            | Yarış durumu: `idle → generated → running → waiting → finished` |
| `currentRoundIndex` | Şu an koşulan round                                             |

### Akış

```
Generate Program → Start Race → Round 1 animasyon → biter → 2sn bekle
→ Round 2 başlar → ... → Round 6 biter → Şampiyon Modal 🏆
```

### Şampiyon Puanlama

| Sıra  | Puan |
| ----- | ---- |
| 1.    | 10   |
| 2.    | 7    |
| 3.    | 5    |
| 4.    | 3    |
| 5.    | 2    |
| 6-10. | 1    |

Eşitlikte birincilik sayısı fazla olan kazanır.

---

## Tipler

```typescript
interface Horse {
  id: number;
  name: string;
  condition: number; // 1-100 arası rastgele kondisyon
  color: string; // Hex renk kodu
}

type RaceStatus = 'idle' | 'generated' | 'running' | 'waiting' | 'finished';

interface Round {
  id: number;
  distance: number; // 1200m - 2200m
  participants: Horse[]; // 10 rastgele at
}

interface RaceResult {
  roundId: number;
  ranking: Horse[]; // Bitiş sırasına göre
}
```

---

## Yarış Animasyonu Nasıl Çalışıyor?

`RaceTrack.vue` içinde `requestAnimationFrame` ile her frame'de atlar hareket ettiriliyor.

- **Hız formülü:** `(condition × 0.05) + (random × 1.5)`
- Yüksek kondisyonlu atlar avantajlı ama rastgelelik her şeyi değiştirebilir
- Atlar bitiş çizgisini geçtikçe `finishOrder` dizisine ekleniyor
- 10 at da bitirince round tamamlanıyor

---

## Testler

Store mantığı **Vitest** ile test ediliyor. Testler `app/tests/store/race.test.ts` dosyasında.

### Test Paketlerinin Kurulumu

```bash
npm install -D vitest @pinia/testing @types/node --legacy-peer-deps
```

### Testleri Çalıştırma

```bash
# Tüm testleri tek seferde çalıştır
npx vitest run

# Watch modunda (dosya değişince otomatik çalışır)
npx vitest
```

### Neler Test Ediliyor?

| Test Grubu        | Açıklama                                                      |
| ----------------- | ------------------------------------------------------------- |
| `initial state`   | Başlangıçta tüm state boş ve idle mi                          |
| `generateHorses`  | 20 at oluşuyor mu, alanlar doğru mu, condition 1-100 arası mı |
| `generateProgram` | 6 round, 10 katılımcı, doğru mesafeler, derin kopya kontrolü  |
| `startRace`       | Program varsa running, yoksa idle kalıyor mu                  |
| `completeRound`   | Sonuç kaydı, derin kopya, waiting → running geçişi, 2sn timer |
| `resetRace`       | Tüm state sıfırlanıyor mu                                     |
| `getters`         | isGenerated, isRunning, currentRound doğru dönüyor mu         |
| `champion`        | Puan hesaplama, en yüksek puan, birincilik sayısı             |

### Örnek Test

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useRaceStore } from '~/store/race';

describe('useRaceStore', () => {
  let store: ReturnType<typeof useRaceStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useRaceStore();
  });

  it('20 at oluşturmalı', () => {
    store.generateHorses();
    expect(store.horses).toHaveLength(20);
  });

  it('6 round ve her roundda 10 at olmalı', () => {
    store.generateProgram();
    expect(store.program).toHaveLength(6);
    store.program.forEach((round) => {
      expect(round.participants).toHaveLength(10);
    });
  });
});
```

### Vitest Config

Proje kökünde `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app', import.meta.url)),
      '@': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
});
```

---

## Kurulum

```bash
npm install
npm run dev
```

---

## Teknolojiler

- **Nuxt 3** — Vue 3 framework
- **Pinia** — State management
- **TailwindCSS** — Styling
- **Font Awesome** — İkonlar
- **TypeScript** — Tip güvenliği
- **Vitest** — Unit testing
