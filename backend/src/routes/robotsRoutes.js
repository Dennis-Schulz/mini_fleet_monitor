import express from 'express';
import {
  getRobots,
  addRobot,
  getRobotById,
  updateRobot,
  deleteRobot,
} from '../controllers/robotsController.js';
import authMiddleware from '../middlewares/authMiddlewares.js';

const router = express.Router();

router.get('/', authMiddleware, getRobots);
router.get('/:id', authMiddleware, getRobotById);
router.post('/', authMiddleware, addRobot);
router.put('/:id', authMiddleware, updateRobot);
router.delete('/:id', authMiddleware, deleteRobot);

export default router;
