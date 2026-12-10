import { z } from 'zod'
import { budgetOptions, limits, packageOptions, serviceOptions } from '~/config/contact-form.config'

const values = <T extends readonly { value: string }[]>(o: T) => o.map((x) => x.value) as [T[number]['value'], ...T[number]['value'][]]
const optional = <T extends z.ZodTypeAny>(t: T) => z.preprocess((v) => (v === '' || v == null ? undefined : v), t.optional())

/** One schema for the brief form, built from contact-form.config.ts; the server parses every submit with it. */
export const BriefSchema = z.strictObject({
  name: z.string().trim().min(limits.name.min).max(limits.name.max),
  email: z.string().trim().max(limits.email.max).pipe(z.email()),
  brand: z.string().trim().min(1).max(limits.brand.max),
  service: z.enum(values(serviceOptions)),
  budget: optional(z.enum(values(budgetOptions))),
  package: optional(z.enum(values(packageOptions))),
  brief: z.string().trim().min(limits.brief.min).max(limits.brief.max),
  consent: z.literal('ya'),
  website: z.literal('').optional(), // the honeypot: must stay empty
  'cf-turnstile-response': z.string().max(4096).optional(),
})

export type Brief = z.infer<typeof BriefSchema>
