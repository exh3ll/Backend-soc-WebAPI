import { Request, Response } from 'express';
import { userService, ApiError } from '../services/user.service';
import { createUserSchema, updateUserSchema } from '../dtos/user.dto';

export const getAllUsers = (req: Request, res: Response) => {
  const users = userService.getAll();
  return res.json(users);
};

export const getUserById = (req: Request, res: Response) => {
  try {
    const user = userService.getById(req.params.id);
    return res.json(user);
  } catch (err) {
    if (err instanceof ApiError) return res.status(err.status).json({ error: err.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const createUser = (req: Request, res: Response) => {
  const parse = createUserSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.errors });

  try {
    const created = userService.create(parse.data);
    return res.status(201).json(created);
  } catch (err) {
    if (err instanceof ApiError) return res.status(err.status).json({ error: err.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateUser = (req: Request, res: Response) => {
  const parse = updateUserSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.errors });

  try {
    const updated = userService.update(req.params.id, parse.data);
    return res.json(updated);
  } catch (err) {
    if (err instanceof ApiError) return res.status(err.status).json({ error: err.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteUser = (req: Request, res: Response) => {
  try {
    userService.delete(req.params.id);
    return res.status(204).send();
  } catch (err) {
    if (err instanceof ApiError) return res.status(err.status).json({ error: err.message });
    return res.status(500).json({ error: 'Internal server error' });
  }
};
