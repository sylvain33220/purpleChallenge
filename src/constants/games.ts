// src/constants/games.ts

import { GameId } from '@/types/game';

export type GameDefinition = {
  id: GameId;
  name: string;
  description: string;
  routeName: string;
};

export const GAMES: GameDefinition[] = [
  {
    id: 'stop-count',
    name: 'Stop Count',
    description: 'Trouve les bons mots avant la fin du temps.',
    routeName: 'StopCountHome',
  },
  {
    id: 'tap-challenge',
    name: 'Tap Challenge',
    description: 'Appuie le plus vite possible pendant le chrono.',
    routeName: 'TapChallengeHome',
  },
  {
    id: 'slide-challenge',
    name: 'Slide Challenge',
    description: 'Glisse le bouton le plus vite possible.',
    routeName: 'SlideChallengeHome',
  },
];