import { z } from "zod";

export const opportunityTypes = [
  "Full-time employment",
  "Remote opportunity",
  "Freelance project",
  "Technical consultation",
  "General enquiry",
] as const;
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters.")
    .max(100, "Use 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Use 254 characters or fewer.")
    .pipe(z.email("Enter a valid email address.")),
  subject: z
    .string()
    .trim()
    .min(4, "Enter at least 4 characters.")
    .max(120, "Use 120 characters or fewer.")
    .regex(/^[^\r\n]+$/, "Use one line."),
  opportunity: z.enum(opportunityTypes, {
    error: "Choose an opportunity type.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Enter at least 20 characters.")
    .max(3000, "Use 3,000 characters or fewer."),
  website: z.string().max(0).optional(),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactResult = {
  status: "success" | "invalid" | "limited" | "unavailable" | "failed";
  message: string;
};
