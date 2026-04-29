import { z } from 'zod';

export const deskFormSchema = z.object({
  code: z.string().min(1, 'Desk code is required.'),
  floorId: z.string().min(1, 'Floor is required.'),
  zoneId: z.string().min(1, 'Zone is required.'),
});

export type DeskFormValues = z.infer<typeof deskFormSchema>;
