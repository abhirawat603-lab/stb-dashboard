import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(2),
  version: z.string().min(1),
  buildNumber: z.string().min(1),
  priority: z.string(),
  customer: z.string().optional(),
  description: z.string().optional(),
  startDate: z.string(),
  expectedEndDate: z.string(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;