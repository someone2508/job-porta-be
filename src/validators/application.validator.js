const { z } = require("zod");

const applyJobSchema = z
  .object({
    coverLetter: z
      .string()
      .trim()
      .max(5000, "Cover letter cannot exceed 5000 characters")
      .optional(),
  })
  .strict();

// Recruiters move an application from APPLIED to SHORTLISTED or REJECTED
const updateApplicationStatusSchema = z
  .object({
    status: z.enum(["SHORTLISTED", "REJECTED", "APPLIED"], {
      error: "status must be APPLIED, SHORTLISTED or REJECTED",
    }),
  })
  .strict();

// GET /api/jobs/:id/applications?status=SHORTLISTED
const jobApplicationsQuerySchema = z
  .object({
    status: z
      .enum(["APPLIED", "SHORTLISTED", "REJECTED"], {
        error: "status must be APPLIED, SHORTLISTED or REJECTED",
      })
      .optional(),
  })
  .strict();

module.exports = {
  applyJobSchema,
  updateApplicationStatusSchema,
  jobApplicationsQuerySchema,
};
