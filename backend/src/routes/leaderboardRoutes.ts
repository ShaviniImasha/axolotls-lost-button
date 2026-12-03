import { Router } from 'express';
import { LeaderboardModel, type LeaderboardEntry } from '../models/LeaderboardModel';
const leaderboard = [
  { playerId: 'sample-1', name: 'CoralComet', avatar: 'fish-peach', score: 320, pearls: 31, completedLevelsCount: 3 },
  { playerId: 'sample-2', name: 'BubblesAxo', avatar: 'axolotl-excited', score: 260, pearls: 27, completedLevelsCount: 3 },
];

export const leaderboardRoutes = Router();

leaderboardRoutes.get('/', (_req, res) => {
  res.json({ leaderboard: LeaderboardModel.rankEntries(leaderboard as LeaderboardEntry[]) });
});

export default leaderboardRoutes;
