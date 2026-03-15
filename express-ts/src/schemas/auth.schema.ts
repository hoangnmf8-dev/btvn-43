import z from "zod";

export const createUserSchema = z.object({
  email: z.string().trim().min(1, "Cannot be left blank")
  .pipe(z.email("Email is not in the correct format.")),
  password: z.string().trim().min(6, "The password must have at least 6 characters."),
  fullName: z.string().trim().min(1, "Cannot be left blank")
});

export const loginSchema = z.object({
  email: z.string().trim().min(1, "Cannot be left blank")
  .pipe(z.email("Email is not in the correct format.")),
  password: z.string().trim().min(6, "The password must have at least 6 characters."),
});