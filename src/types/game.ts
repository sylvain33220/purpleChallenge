// src/types/game.ts

export type GameId = 'stop-count' | 'tap-challenge' | 'slide-challenge';

export type ChallengeDuration = 10 | 20 | 40 | 60;

export type GameMode = {
  id: string;
  label: string;
  duration?: ChallengeDuration;
};

export type GameResult = {
  id: string;
  gameId: GameId;
  modeId: string;
  duration?: ChallengeDuration;
  score: number;
  createdAt: string;
  localOnly: boolean;
  synced: boolean;
};