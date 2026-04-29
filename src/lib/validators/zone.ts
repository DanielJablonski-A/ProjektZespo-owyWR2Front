import { z } from 'zod';

export const zoneFormSchema = z.object({
  name: z.string().min(1, 'Zone name is required.'),
  floorId: z.string().min(1, 'Floor is required.'),
  allowedTeamIds: z.array(z.string()).default([]),
});

export type ZoneFormValues = z.infer<typeof zoneFormSchema>;
