import { z } from 'zod';

export const franchiseSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(20, 'Phone number is too long.'),
  preferredState: z.string().trim().min(2, 'Please select a preferred state or region.'),
  preferredCity: z.string().trim().min(2, 'Please enter a preferred city.').max(80),
  hasFnbExperience: z.enum(['yes', 'no'], {
    errorMap: () => ({ message: 'Please select an option.' }),
  }),
  handsOnManagement: z.enum(['yes', 'no'], {
    errorMap: () => ({ message: 'Please select an option.' }),
  }),
  background: z.string().trim().max(1000).optional().default(''),
  hasSpace: z.enum(['yes', 'no'], {
    errorMap: () => ({ message: 'Please indicate whether you have a space.' }),
  }),
  carpetArea: z.string().trim().max(40).optional().default(''),
  locationTypes: z.array(z.string()).min(1, 'Select at least one preferred location type.'),
  siteAddress: z.string().trim().max(500).optional().default(''),
  declaration: z.literal(true, {
    errorMap: () => ({ message: 'Please confirm the declaration before submitting.' }),
  }),
});

export type FranchiseFormData = z.infer<typeof franchiseSchema>;

export const feedbackSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  outlet: z.string().trim().max(100).optional().default(''),
  rating: z.number().int().min(1).max(5).default(5),
  message: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters so we can act on your feedback.')
    .max(1200),
});

export type FeedbackFormData = z.infer<typeof feedbackSchema>;
