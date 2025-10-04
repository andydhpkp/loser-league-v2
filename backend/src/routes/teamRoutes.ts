import { Router } from 'express';
import { TeamController } from '../controllers/teamController';

const router = Router();

router.get('/', TeamController.getAllTeams);
router.get('/:id', TeamController.getTeamById);
router.get('/team/:team_name', TeamController.getTeamByName);

router.post('/', TeamController.createTeam);

router.put('/:id', TeamController.updateTeam);
router.put('/team/:team_name', TeamController.updateTeamByName);
router.put('/reset-records', TeamController.resetAllRecords);

router.delete('/:id', TeamController.deleteTeam);
router.delete('/', TeamController.deleteAllTeams);

export default router;
