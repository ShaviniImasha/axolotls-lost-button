import { Router } from 'express';
import { authenticateToken, type AuthenticatedRequest } from '../middleware/authenticationMiddleware';
import { ScoreModel } from '../models/ScoreModel';

export const scoreRoutes = Router();

scoreRoutes.post('/submit', authenticateToken, (req: AuthenticatedRequest, res) => {
  const { score, levelId, pearls } = req.body;
  res.json({
    success: true,
    userId: req.user?.uid,
    recordedScore: ScoreModel.calculateFinalScore(score, 1),
    levelId,
    pearls,
    timestamp: new Date().toISOString(),
  });
});

export default scoreRoutes;
