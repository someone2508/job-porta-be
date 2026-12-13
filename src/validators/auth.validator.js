const { z, email } = require("zod");

const emailField = z
  .string({ error: "Email is required" })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: "Please provide a valid email address" }));

const registerSchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .trim()
      .min(2, "Name must be at least 2 chars")
      .max(100, "Name can be at max 100 chars"),

    email: emailField,

    password: z
      .string({ error: "Password is required" })
      .min(8, "Password must contain at least 8 characters")
      .max(80, "Password cannot exced 80 chars"),
    role: z
      .enum(["JOB_SEEKER", "RECRUITER"], {
        error: "Role must me JOB_SEEKER or RECRUITER",
      })
      .default("JOB_SEEKER"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\- ]{7,20}$/, "Phone number is invalid")
      .optional(),
    company: z
      .object({
        name: z.string({ error: "Company name is required" }),
        description: z.string().trim().max(2000).optional(),
        website: z.string().max(255).optional(),
      })
      .optional(),
  })
  .strict(); // reject unknown fields

const loginSchema = z
  .object({
    email: emailField,
    password: z
      .string({ error: "Password is required" })
      .min(1, "Password is required"),
  })
  .strict();

module.exports = {
  registerSchema,
  loginSchema,
};
