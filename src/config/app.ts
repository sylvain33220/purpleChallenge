// src/config/app.ts

export const APP_NAME = 'Purple Challenge';

export const GAME_IDS = {
  STOP_COUNT: 'stop-count',
  TAP_CHALLENGE: 'tap-challenge',
  SLIDE_CHALLENGE: 'slide-challenge',
} as const;

export const CHALLENGE_DURATIONS = [10, 20, 40, 60] as const;