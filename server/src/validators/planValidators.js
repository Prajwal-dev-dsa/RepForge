import mongoose from 'mongoose';
import { z } from 'zod';

export const createPlanSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().toLowerCase().min(2).max(100),
  subtitle: z.string().trim().max(80).optional().default(''),
  description: z.string().trim().max(500).optional().default(''),
  durationMonths: z.coerce.number().int().refine((v) => [1, 6, 12].includes(v), {
    message: 'Duration must be 1, 6, or 12 months',
  }),
  pricePaise: z.coerce.number().int().positive('Price in paise must be positive'),
  benefits: z.array(z.string().trim()).optional().default([]),
  highlightLabel: z.string().trim().nullable().optional().default(null),
  isFeatured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.coerce.number().int().optional().default(0),
});

export const updatePlanSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  subtitle: z.string().trim().max(80).optional(),
  description: z.string().trim().max(500).optional(),
  pricePaise: z.coerce.number().int().positive('Price in paise must be positive').optional(),
  benefits: z.array(z.string().trim()).optional(),
  highlightLabel: z.string().trim().nullable().optional(),
  isFeatured: z.boolean().optional(),
  displayOrder: z.coerce.number().int().optional(),
});

export const planStatusSchema = z.object({
  isActive: z.boolean(),
});

export const planIdParamSchema = z.object({
  planId: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), 'Invalid plan ID'),
});
