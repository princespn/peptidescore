import { z } from "zod";

export const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating"),
  comment: z.string().min(10, "Comment must be at least 10 characters"),
});
