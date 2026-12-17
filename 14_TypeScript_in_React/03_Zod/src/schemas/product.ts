import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number().int(),
  title: z.string().min(1),
  price: z.number().positive(),
  description: z.string().min(1),
  category: z.string(),
  image: z.url(),
  rating: z.object({ rate: z.number(), count: z.number().int() }).optional(),
});

export type Product = z.infer<typeof ProductSchema>;
