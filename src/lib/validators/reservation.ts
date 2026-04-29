import { z } from 'zod';

export const reservationFormSchema = z
  .object({
    startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
    endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
  })
  .refine(data => data.endTime > data.startTime, {
    message: 'End time must be after start time.',
    path: ['root'],
  });

export type ReservationFormValues = z.infer<typeof reservationFormSchema>;
