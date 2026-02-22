import { z } from 'zod'

export const buildWebSchema = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) => {
  const baseSchema = z.object({
    resultado: z.string(),
    success: z.boolean(),
  })

  return z.discriminatedUnion('success', [
    baseSchema.extend({
      success: z.literal(false),
    }),
    baseSchema.extend({
      success: z.literal(true),
      ...schema.shape,
    }),
  ])
}
