import { z } from "zod";
export const urlSchema = z
  .string()
  .trim()
  .regex(
    /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
    "Invalid domain or subdomain"
  );
