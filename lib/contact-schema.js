import { z } from 'zod'

export const MESSAGE_MAX = 4000

/** Server-side validation for the contact form. */
export function contactSchema(categories) {
  return z.object({
    name: z.string().trim().min(2, 'Please enter your full name.').max(100, 'Name is too long.'),
    email: z.string().trim().max(200, 'Email address is too long.').pipe(z.email('Please enter a valid email address.')),
    category: z.string().refine((v) => categories.includes(v), 'Please choose an enquiry type.'),
    subject: z.string().trim().min(3, 'Please add a short subject.').max(150, 'Subject is too long (150 characters maximum).'),
    message: z.string().trim().min(20, 'Please write at least 20 characters.').max(MESSAGE_MAX, `Message is too long (${MESSAGE_MAX} characters maximum).`),
    consentToUpdates: z.boolean(),
  })
}
