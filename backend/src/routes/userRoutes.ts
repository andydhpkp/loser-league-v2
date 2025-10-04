import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { requireAuth } from '../middleware/auth';
import { validate, schemas } from '../middleware/validation';

const router = Router();

// Public routes
router.post('/register', validate(schemas.register), UserController.register);
router.post('/login', validate(schemas.login), UserController.login);
router.post('/logout', UserController.logout);
router.post('/reset-password', UserController.resetPassword);

// Protected routes
router.get('/', requireAuth, UserController.getAllUsers);
router.get('/logged', requireAuth, UserController.getLoggedInUser);
router.get('/:id', requireAuth, UserController.getUserById);
router.get('/username/:username', requireAuth, UserController.getUserByUsername);
router.put('/:id', requireAuth, UserController.updateUser);
router.delete('/:id', requireAuth, UserController.deleteUser);
router.put('/:id/add-win', requireAuth, UserController.addWin);
router.get('/:id/wins', requireAuth, UserController.getUserWins);

export default router;
