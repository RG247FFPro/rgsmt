import { z } from "zod";

export const requestSchema = z
  .object({
    kind: z.enum(["order", "support"]),
    name: z.string().trim().min(1, "Please enter your name").max(100),
    email: z.string().trim().email("Please enter a valid email").max(200),
    discord: z.string().trim().max(60).optional(),
    service: z.enum(["minecraft", "vps"]).optional(),
    plan: z.string().trim().max(40).optional(),
    message: z.string().trim().max(2000, "Please keep it under 2000 characters"),
    // Hidden field a real person leaves empty
    trap: z.string().max(200).optional(),
  })
  .refine((v) => v.kind !== "support" || v.message.length >= 5, {
    path: ["message"],
    message: "Please tell us what you need help with",
  })
  .refine((v) => v.kind !== "order" || (v.service !== undefined && !!v.plan), {
    path: ["plan"],
    message: "Please choose a plan",
  });

export type RequestInput = z.infer<typeof requestSchema>;
