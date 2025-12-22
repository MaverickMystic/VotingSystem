// Example Zod Schema for Reference
import { z } from "zod";

// Zod Schema Definition
export const candidateSchema = z.object({
  name: z.string().min(3, "Name is required and must be at least 3 characters"),
  gender: z.enum(["male", "female"], {
    message:"Gender is required"
  }),
  group: z
  .string()
  .nonempty("Group is required")
  .transform((val) => Number(val))
  .refine((val) => !isNaN(val), { message: "Group must be a number" }),
  photo: z.instanceof(File, { message: "Photo is required" }),
});

export const candidateFormSchema = z.object({
  name: z.string().min(3, "Name is required and must be at least 3 characters"),
  gender: z.enum(["male", "female"], {
    message:"Gender is required"
  }),
group: z
  .string()
  .nonempty("Group is required")
  .transform((val) => Number(val))
  .refine((val) => !isNaN(val), { message: "Group must be a number" }),
  photo: z.instanceof(File, { message: "Photo is required" }),
});

// Type Definition for your form data
export type CandidateData = z.infer<typeof candidateSchema>;
export type CandidateFormData=z.infer<typeof candidateFormSchema>;