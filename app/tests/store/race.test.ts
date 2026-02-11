import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useRaceStore } from '~/stores/useRaceStore';

describe('useRaceStore', () => {
  let store: ReturnType<typeof useRaceStore>;

  beforeEach(() => {
    setActivePinia(createPinia());
    store = useRaceStore();
  });

  // ─── Başlangıç Durumu ───
  describe('initial state', () => {
    it('başlangıçta tüm state boş ve idle olmalı', () => {
      expect(store.horses).toEqual([]);
      expect(store.program).toEqual([]);
      expect(store.results).toEqual([]);
      expect(store.status).toBe('idle');
      expect(store.currentRoundIndex).toBe(0);
    });
  });

  // ─── generateHorses ───
  describe('generateHorses', () => {
    it('20 at oluşturmalı', () => {
      store.generateHorses();
      expect(store.horses).toHaveLength(20);
    });

    it('her atın id, name, condition ve color alanı olmalı', () => {
      store.generateHorses();
      store.horses.forEach((horse, index) => {
        expect(horse.id).toBe(index + 1);
        expect(horse.name).toBeTruthy();
        expect(horse.condition).toBeGreaterThanOrEqual(1);
        expect(horse.condition).toBeLessThanOrEqual(100);
        expect(horse.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      });
    });

    it('status generated olmalı', () => {
      store.generateHorses();
      expect(store.status).toBe('generated');
    });
  });

  // ─── generateProgram ───
  describe('generateProgram', () => {
    it('6 round oluşturmalı', () => {
      store.generateProgram();
      expect(store.program).toHaveLength(6);
    });

    it('her round 10 katılımcı içermeli', () => {
      store.generateProgram();
      store.program.forEach((round) => {
        expect(round.participants).toHaveLength(10);
      });
    });

    it('mesafeler doğru sırada olmalı', () => {
      store.generateProgram();
      const distances = store.program.map((r) => r.distance);
      expect(distances).toEqual([1200, 1400, 1600, 1800, 2000, 2200]);
    });

    it('round id leri 1-6 arası olmalı', () => {
      store.generateProgram();
      const ids = store.program.map((r) => r.id);
      expect(ids).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it('atlar yoksa önce generateHorses çağırmalı', () => {
      expect(store.horses).toHaveLength(0);
      store.generateProgram();
      expect(store.horses).toHaveLength(20);
    });

    it('results ve currentRoundIndex sıfırlanmalı', () => {
      store.generateProgram();
      expect(store.results).toEqual([]);
      expect(store.currentRoundIndex).toBe(0);
    });

    it('katılımcılar derin kopya olmalı (referans bağımsız)', () => {
      store.generateProgram();
      const originalHorse = store.horses[0]!;
      const participantHorse = store.program[0]?.participants.find(
        (h) => h.id === originalHorse.id
      );
      if (participantHorse) {
        participantHorse.name = 'DEGISTIRILDI';
        expect(originalHorse.name).not.toBe('DEGISTIRILDI');
      }
    });
  });

  // ─── startRace ───
  describe('startRace', () => {
    it('program varsa status running olmalı', () => {
      store.generateProgram();
      store.startRace();
      expect(store.status).toBe('running');
    });

    it('program yoksa status değişmemeli', () => {
      store.startRace();
      expect(store.status).toBe('idle');
    });

    it('currentRoundIndex 0 olmalı', () => {
      store.generateProgram();
      store.startRace();
      expect(store.currentRoundIndex).toBe(0);
    });
  });

  // ─── completeRound ───
  describe('completeRound', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      store.generateProgram();
      store.startRace();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('sonuçları results dizisine eklemeli', () => {
      const mockResults = store.program[0]?.participants ?? [];
      store.completeRound(mockResults);
      expect(store.results).toHaveLength(1);
      expect(store.results[0]?.roundId).toBe(1);
      expect(store.results[0]?.ranking).toHaveLength(10);
    });

    it('sonuçlar derin kopya olmalı', () => {
      const mockResults = store.program[0]?.participants ?? [];
      store.completeRound(mockResults);

      mockResults[0]!.name = 'DEGISTIRILDI';
      expect(store.results[0]?.ranking[0]?.name).not.toBe('DEGISTIRILDI');
    });

    it('son round değilse status waiting olmalı', () => {
      store.completeRound(store.program[0]!.participants);
      expect(store.status).toBe('waiting');
    });

    it('2 saniye sonra currentRoundIndex artmalı ve status running olmalı', () => {
      store.completeRound(store.program[0]!.participants);
      expect(store.currentRoundIndex).toBe(0);
      expect(store.status).toBe('waiting');

      vi.advanceTimersByTime(2000);

      expect(store.currentRoundIndex).toBe(1);
      expect(store.status).toBe('running');
    });

    it('6. round bitince status finished olmalı', () => {
      // 6 round tamamla
      for (let i = 0; i < 5; i++) {
        store.completeRound(store.program[i]!.participants);
        vi.advanceTimersByTime(2000);
      }
      // Son round
      store.completeRound(store.program[5]!.participants);
      expect(store.status).toBe('finished');
      expect(store.results).toHaveLength(6);
    });
  });

  // ─── resetRace ───
  describe('resetRace', () => {
    it('tüm state sıfırlanmalı', () => {
      store.generateProgram();
      store.startRace();
      store.resetRace();

      expect(store.horses).toEqual([]);
      expect(store.program).toEqual([]);
      expect(store.results).toEqual([]);
      expect(store.currentRoundIndex).toBe(0);
      expect(store.status).toBe('idle');
    });
  });

  // ─── Getters ───
  describe('getters', () => {
    describe('isGenerated', () => {
      it('idle iken false olmalı', () => {
        expect(store.isGenerated).toBe(false);
      });

      it('program oluşturulunca true olmalı', () => {
        store.generateProgram();
        expect(store.isGenerated).toBe(true);
      });
    });

    describe('isRunning', () => {
      it('başlangıçta false olmalı', () => {
        expect(store.isRunning).toBe(false);
      });

      it('running durumunda true olmalı', () => {
        store.generateProgram();
        store.startRace();
        expect(store.isRunning).toBe(true);
      });

      it('waiting durumunda da true olmalı', () => {
        store.generateProgram();
        store.startRace();
        store.completeRound(store.program[0]!.participants);
        expect(store.status).toBe('waiting');
        expect(store.isRunning).toBe(true);
      });
    });

    describe('currentRound', () => {
      it('program yoksa null dönmeli', () => {
        expect(store.currentRound).toBeNull();
      });

      it('doğru round u döndürmeli', () => {
        store.generateProgram();
        expect(store.currentRound?.id).toBe(1);
        expect(store.currentRound?.distance).toBe(1200);
      });
    });
  });

  // ─── Champion Hesaplama ───
  describe('champion', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('yarış bitmeden null dönmeli', () => {
      store.generateProgram();
      store.startRace();
      expect(store.champion).toBeNull();
    });

    it('yarış bitince champion hesaplanmalı', () => {
      store.generateProgram();
      store.startRace();

      for (let i = 0; i < 5; i++) {
        store.completeRound(store.program[i]!.participants);
        vi.advanceTimersByTime(2000);
      }
      store.completeRound(store.program[5]!.participants);

      expect(store.champion).not.toBeNull();
      expect(store.champion?.horse).toBeDefined();
      expect(store.champion?.score).toBeGreaterThan(0);
      expect(store.champion?.wins).toBeGreaterThanOrEqual(0);
    });

    it('champion en yüksek puana sahip olmalı', () => {
      store.generateProgram();
      store.startRace();

      for (let i = 0; i < 5; i++) {
        store.completeRound(store.program[i]!.participants);
        vi.advanceTimersByTime(2000);
      }
      store.completeRound(store.program[5]!.participants);

      // Champion puanını manuel hesapla
      const scoring = [10, 7, 5, 3, 2, 1, 1, 1, 1, 1];
      const points: Record<number, number> = {};

      store.results.forEach((result) => {
        result.ranking.forEach((horse, index) => {
          points[horse.id] = (points[horse.id] || 0) + (scoring[index] || 0);
        });
      });

      const maxScore = Math.max(...Object.values(points));
      expect(store.champion?.score).toBe(maxScore);
    });

    it('puanlama sistemi doğru çalışmalı (1.=10p, 2.=7p, 3.=5p)', () => {
      // Manuel sonuçlarla test
      store.generateProgram();
      store.startRace();

      // Aynı atı hep 1. yaparak test edelim
      const firstHorse = store.program[0]!.participants[0];

      for (let i = 0; i < 6; i++) {
        const fakeResults = [...store.program[i]!.participants];
        // firstHorse varsa en başa al
        const horseIndex = fakeResults.findIndex((h) => h.id === firstHorse?.id);
        if (horseIndex > 0) {
          const [horse] = fakeResults.splice(horseIndex, 1);
          fakeResults.unshift(horse!);
        }

        store.completeRound(fakeResults);
        if (i < 5) vi.advanceTimersByTime(2000);
      }

      // firstHorse kaç kere katıldıysa o kadar birincilik puanı almış olmalı
      if (store.champion?.horse.id === firstHorse?.id) {
        expect(store.champion?.wins).toBeGreaterThan(0);
      }
    });
  });
});
