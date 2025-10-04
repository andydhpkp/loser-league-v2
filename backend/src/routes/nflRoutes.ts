import { Router } from 'express';
import { NFLController } from '../controllers/nflController';

const router = Router();

router.get('/current-week', NFLController.getCurrentWeek);
router.get('/schedule/:week', NFLController.getWeekSchedule);
router.get('/odds/:week', NFLController.getWeekOdds);
router.get('/teams', NFLController.getAllTeams);
router.get('/records/:week', NFLController.getTeamRecords);
router.get('/proxy/nfl-:year', NFLController.proxyFixtureDownload);

export default router;
