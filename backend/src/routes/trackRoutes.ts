import { Router } from 'express';
import { TrackController } from '../controllers/trackController';
import { requireAuth } from '../middleware/auth';
import { validate, schemas } from '../middleware/validation';

const router = Router();

// All track routes require authentication
router.use(requireAuth);

router.get('/', TrackController.getAllTracks);
router.get('/alive', TrackController.getAliveTracks);
router.get('/eliminated', TrackController.getEliminatedTracks);
router.get('/alive-without-pick', TrackController.getAliveTracksWithoutPick);
router.get('/user/:userId/alive', TrackController.getUserAliveTracks);
router.get('/:id', TrackController.getTrackById);

router.post('/', TrackController.createTrack);
router.put('/:id', validate(schemas.makePick), TrackController.makePick);
router.put('/:id/loser', TrackController.setLoser);
router.put('/reset-current-picks', TrackController.resetAllCurrentPicks);
router.put('/reset-wrong-pick/:trackId', TrackController.resetWrongPick);
router.put('/force-picks', TrackController.forcePicks);

router.delete('/:id', TrackController.deleteTrack);

export default router;
