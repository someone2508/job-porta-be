const { z } = require("zod");

// Only these fields can be changed. Because of .strict(), a request that tries to
// send "role": "ADMIN" or "email" is rejected instead of silently updating them.
const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(100)
      .optional(),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\- ]{7,20}$/, "Phone number is invalid")
      .nullable()
      .optional(),
    headline: z.string().trim().max(150).nullable().optional(),
    experienceYears: z.number().int().min(0).max(60).nullable().optional(),
  })
  .strict();

module.exports = { updateProfileSchema };
