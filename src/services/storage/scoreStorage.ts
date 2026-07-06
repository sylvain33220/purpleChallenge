// src/services/storage/scoresStorage.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameResult } from '@/types/game';

const SCORES_KEY = 'purple-challenge:scores';

export async function getLocalScores(): Promise<GameResult[]> {
  const raw = await AsyncStorage.getItem(SCORES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveLocalScore(score: GameResult): Promise<void> {
  const scores = await getLocalScores();
  const updatedScores = [score, ...scores];

  await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(updatedScores));
}

export async function getUnsyncedScores(): Promise<GameResult[]> {
  const scores = await getLocalScores();
  return scores.filter((score) => !score.synced);
}