import { z } from 'zod'
import type { Dictionary } from '@/i18n'

export type MessageErrorKey = keyof Dictionary['contact']['errors']

const key = (value: MessageErrorKey) => value

const nameRule = z
  .string()
  .trim()
  .min(1, key('required'))
  .min(2, key('min2'))
  .max(100, key('max100'))
  .regex(/^[A-Za-zÀ-ÿ]+( [A-Za-zÀ-ÿ]+)*$/, key('letters'))

export const messageSchema = z.object({
  firstName: nameRule,
  lastName: nameRule,
  email: z
    .string()
    .trim()
    .min(1, key('required'))
    .max(100, key('max100'))
    .pipe(z.email(key('email'))),
  phone: z
    .string()
    .trim()
    .min(1, key('required'))
    .max(25, key('phone'))
    .regex(/^\+?[1-9][\d ()-]{3,}$/, key('phone')),
  message: z
    .string()
    .trim()
    .min(1, key('required'))
    .min(20, key('min20'))
    .max(500, key('max500')),
})

export type MessageFormValues = z.infer<typeof messageSchema>
