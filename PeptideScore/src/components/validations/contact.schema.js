// contact.schema.js
import { z } from "zod";

export const contactSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Valid email is required"), 
    about: z.string().min(1, "About field is required"),
    message: z.string().min(1, "Message is required"),
});