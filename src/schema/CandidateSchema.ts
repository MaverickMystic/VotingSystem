// Example Zod Schema for Reference
import { z } from "zod";

// Zod Schema Definition
export const candidateSchema = z.object({
  name: z.string().min(3, "Name is required and must be at least 3 characters"),
  gender: z.enum(["male", "female"], {
    message:"Gender is required"
  }),

  age: z.coerce.number().int().min(18, "Must be 18 or older"),
  height: z.coerce.number().min(3, "Height must be at least 3ft"),
  major: z.string().min(2, "Major is required "),

  photo: z.instanceof(File, { message: "Photo is required" }),
});

export const candidateFormSchema = z.object({
  name: z.string().min(3, "Name is required and must be at least 3 characters"),
  gender: z.enum(["male", "female"], {
    message:"Gender is required"
  }),

  age: z.coerce.number().int().min(18, "Must be 18 or older"),
  heightFeet: z.coerce.number().min(3, "Height must be at least 3ft"),
  heightInches: z.coerce.number().min(0).max(11, "Inches must be between 0 and 11"),
  major: z.string().min(2, "Major is required "),

  photo: z.instanceof(File, { message: "Photo is required" }),
});

// Type Definition for your form data
export type CandidateData = z.infer<typeof candidateSchema>;
export type CandidateFormData=z.infer<typeof candidateFormSchema>;