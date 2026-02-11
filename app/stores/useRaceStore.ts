import { defineStore } from 'pinia';
import { HORSE_NAMES, HORSE_COLORS } from '@/constants/horses';
import type { Horse, RaceStatus, RaceResult, Round } from '~/types/race';

export const useRaceStore = defineStore('race', {
  state: () => ({
    horses: [] as Horse[],
    program: [] as Round[],
    results: [] as RaceResult[],
    status: 'idle' as RaceStatus,
    currentRoundIndex: 0,
  }),

  getters: {
    isGenerated: (state) => state.status !== 'idle',
    isRunning: (state) => state.status === 'running' || state.status === 'waiting',
    currentRound: (state) => state.program[state.currentRoundIndex] || null,

    // Şampiyon hesaplama: Her ata puan ver (1. = 10p, 2. = 7p, 3. = 5p, 4. = 3p, 5. = 2p, geri kalan = 1p)
    champion: (state) => {
      if (state.status !== 'finished' || state.results.length === 0) return null;

      const points: Record<number, { horse: Horse; score: number; wins: number }> = {};
      const scoring = [10, 7, 5, 3, 2, 1, 1, 1, 1, 1];

      state.results.forEach((result) => {
        result.ranking.forEach((horse, index) => {
          if (!points[horse.id]) {
            points[horse.id] = { horse, score: 0, wins: 0 };
          }
          const entry = points[horse.id]!;
          entry.score += scoring[index] || 0;
          if (index === 0) entry.wins++;
        });
      });

      return (
        Object.values(points).sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          return b.wins - a.wins;
        })[0] || null
      );
    },
  },

  actions: {
    generateHorses() {
      this.horses = HORSE_NAMES.map((name, index) => {
        const horseColor = HORSE_COLORS[index] ?? '#000000';

        return {
          id: index + 1,
          name: String(name),
          condition: Math.floor(Math.random() * 100) + 1,
          color: String(horseColor),
        } as Horse;
      });

      this.status = 'generated';
    },

    generateProgram() {
      if (this.horses.length === 0) this.generateHorses();

      const distances = [1200, 1400, 1600, 1800, 2000, 2200];

      this.program = distances.map((dist, index) => {
        const shuffled = [...this.horses].sort(() => 0.5 - Math.random()).slice(0, 10);

        return {
          id: index + 1,
          distance: dist,
          participants: JSON.parse(JSON.stringify(shuffled)),
        };
      });

      this.results = [];
      this.currentRoundIndex = 0;
      this.status = 'generated';
    },

    startRace() {
      if (this.program.length === 0) return;
      this.currentRoundIndex = 0;
      this.status = 'running';
    },

    completeRound(roundResults: Horse[]) {
      this.results.push({
        roundId: this.currentRoundIndex + 1,
        ranking: JSON.parse(JSON.stringify(roundResults)),
      } as RaceResult);

      if (this.currentRoundIndex < 5) {
        this.status = 'waiting';

        setTimeout(() => {
          this.currentRoundIndex++;
          this.status = 'running';
        }, 2000);
      } else {
        this.status = 'finished';
      }
    },

    resetRace() {
      this.horses = [];
      this.program = [];
      this.results = [];
      this.currentRoundIndex = 0;
      this.status = 'idle';
    },
  },
});
