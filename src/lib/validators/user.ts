import { z } from 'zod';

export const userFormSchema = z.object({
  teamIds: z.array(z.string()).default([]),
  role: z.enum(['admin', 'employee']),
  isActive: z.boolean(),
});

export type UserFormValues = z.infer<typeof userFormSchema>;
