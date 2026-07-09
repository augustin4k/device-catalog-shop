import { z } from 'zod';

export const DeviceSchema = z.object({
    id: z.string(),
    slug: z.string(),
    brand: z.string(),
    model: z.string(),
    category: z.enum(['smartphone', 'wearable', 'accessory']),
    priceMDL: z.number(),
    oldPriceMDL: z.number().optional().nullable(),
    inStock: z.boolean(),
    image: z.string(),
    badge: z.enum(['top', 'new', 'sale']).optional().nullable(),
    specs: z.object({
        display: z.string().optional(),
        storage: z.string().optional(),
        battery: z.string().optional(),
    }),
});

export type Device = z.infer<typeof DeviceSchema>;

export const CatalogQuerySchema = z.object({
  brand: z.string().optional().default(''),
  minPrice: z.coerce.number().min(0).optional().default(0),
  maxPrice: z.coerce.number().min(0).optional().default(Infinity),
  sortBy: z
    .enum(['price_asc', 'price_desc', 'brand'])
    .optional()
    .default('price_asc'),
});

export type CatalogQuery = z.infer<typeof CatalogQuerySchema>;
