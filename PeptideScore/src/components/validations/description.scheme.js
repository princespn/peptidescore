import { z } from "zod";

export const descriptionSchema = z
  .string()
  .min(10, "Description must be at least 10 characters long")
  .max(1500, "Description cannot exceed 1500 characters")
  .trim();
