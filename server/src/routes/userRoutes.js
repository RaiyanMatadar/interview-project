import { Router } from 'express';
import mongoose from 'mongoose';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController.js';
import { createHttpError } from '../middleware/errorHandler.js';

const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

function validateObjectId(req, _res, next) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id) || !OBJECT_ID_PATTERN.test(id)) {
    return next(createHttpError(400, 'Invalid user ID'));
  }
  next();
}

const router = Router();

router.get('/', getUsers);
router.post('/', createUser);
router.get('/:id', validateObjectId, getUserById);
router.put('/:id', validateObjectId, updateUser);
router.delete('/:id', validateObjectId, deleteUser);

export default router;
