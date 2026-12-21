import User from '../models/User.js';
import { createHttpError } from '../middleware/errorHandler.js';

const ALLOWED_FIELDS = ['name', 'email', 'phone'];

function readUserInput(body, isPartialUpdate) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createHttpError(400, 'Request body must be a JSON object');
  }

  const userData = {};
  const fieldErrors = {};

  for (const field of ALLOWED_FIELDS) {
    const isPresent = Object.prototype.hasOwnProperty.call(body, field);
    if (isPartialUpdate && !isPresent) {
      continue;
    }

    const value = body[field];
    if (value === undefined) {
      continue;
    }

    if (typeof value !== 'string') {
      const label = field.charAt(0).toUpperCase() + field.slice(1);
      if (value === null) {
        fieldErrors[field] = `${label} is required`;
      } else {
        fieldErrors[field] = `${label} must be a string`;
      }
      continue;
    }

    userData[field] = value;
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw createHttpError(400, 'Validation failed', fieldErrors);
  }

  if (isPartialUpdate && Object.keys(userData).length === 0) {
    throw createHttpError(400, 'Provide at least one field to update');
  }

  return userData;
}

export async function getUsers(_req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return next(createHttpError(404, 'User not found'));
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function createUser(req, res, next) {
  try {
    const userData = readUserInput(req.body, false);
    const createdUser = await User.create(userData);
    res.status(201).json(createdUser);
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req, res, next) {
  try {
    const userData = readUserInput(req.body, true);
    const updatedUser = await User.findByIdAndUpdate(req.params.id, userData, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!updatedUser) {
      return next(createHttpError(404, 'User not found'));
    }
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return next(createHttpError(404, 'User not found'));
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    next(error);
  }
}
