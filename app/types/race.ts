export interface Horse {
  id: number;
  name: string;
  condition: number;
  color: string;
}

export type RaceStatus = 'idle' | 'generated' | 'running' | 'waiting' | 'finished';

export interface Round {
  id: number;
  distance: number;
  participants: Horse[];
}

export interface RaceResult {
  roundId: number;
  ranking: Horse[];
}
