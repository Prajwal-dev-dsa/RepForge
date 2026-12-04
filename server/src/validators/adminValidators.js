import mongoose from 'mongoose';
import { z } from 'zod';

export const listMembersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  search: z.string().trim().max(100).optional().default(''),
  status: z.enum(['all', 'active', 'inactive']).optional().default('all'),
});

export const memberIdParamSchema = z.object({
  userId: z
    .string()
    .refine((val) => mongoose.Types.ObjectId.isValid(val), 'Invalid member ID format'),
});
