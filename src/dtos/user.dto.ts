import { z } from 'zod';

export const createUserSchema = z.object({
  id: z.string().min(1),
  username: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  age: z.number().int().nonnegative().nullable().optional(),
});
export type CreateUserDto = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  age: z.number().int().nonnegative().nullable().optional(),
});
export type UpdateUserDto = z.infer<typeof updateUserSchema>;
