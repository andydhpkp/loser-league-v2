import { Router } from 'express';
import userRoutes from './userRoutes';
import trackRoutes from './trackRoutes';
import teamRoutes from './teamRoutes';
import nflRoutes from './nflRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/tracks', trackRoutes);
router.use('/teams', teamRoutes);
router.use('/nfl', nflRoutes);

export default router;
