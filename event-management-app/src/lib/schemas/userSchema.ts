
import { z } from "zod";

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Enter a name"),
  email: z.string().email("Invalid email"),
  role: z.enum(["admin", "organizer", "staff", "attendee"]),
  phone: z.string().optional(),
  photoURL: z.string().url().optional(),
});

export type UserFormData = z.infer<typeof userSchema>;
