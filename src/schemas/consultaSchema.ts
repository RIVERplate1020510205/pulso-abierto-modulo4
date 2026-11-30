
import { z } from 'zod'

export const consultaSchema = z.object({
  moneda: z.enum(['usd'])
})

export type ConsultaDatos = z.infer<typeof consultaSchema>
