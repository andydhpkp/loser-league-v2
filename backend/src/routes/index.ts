import { Router } from 'express';
import userRoutes from './userRoutes';
import trackRoutes from './trackRoutes';
import teamRoutes from './teamRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/tracks', trackRoutes);
router.use('/teams', teamRoutes);

export default router;
