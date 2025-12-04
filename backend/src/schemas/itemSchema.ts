import { z } from 'zod';

export const ItemCreateSchema = z.object({
  title: z.string().min(1),
  city: z.string().min(1),
  price: z.number().nonnegative(),
  surface: z.number().nonnegative().optional(),
  image: z.string().url().optional()
});

export const ItemUpdateSchema = ItemCreateSchema.partial();

export type ItemCreate = z.infer<typeof ItemCreateSchema>;
export type ItemUpdate = z.infer<typeof ItemUpdateSchema>;

// Query validation for list endpoint (coerces strings to numbers)
export const ItemQuerySchema = z.object({
  city: z.string().min(1).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  minSurface: z.coerce.number().nonnegative().optional(),
  maxSurface: z.coerce.number().nonnegative().optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional()
});

// Params validation for routes using :id
export const ItemIdParamSchema = z.object({
  id: z.string().min(1)
});

export type ItemListQuery = z.infer<typeof ItemQuerySchema>;
export type ItemIdParams = z.infer<typeof ItemIdParamSchema>;
