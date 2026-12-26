const { z } = require("zod");
const { paginationFields } = require("./common.validator");

const EMPLOYMENT_TYPES = ["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP"];
const JOB_STATUSES = ["OPEN", "CLOSED"];

const jobFields = {
  title: z
    .string({ error: "Title is required" })
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(150),
  description: z
    .string({ error: "Description is required" })
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(5000),
  location: z.string({ error: "Location is required" }).trim().min(2).max(100),
  employmentType: z.enum(EMPLOYMENT_TYPES, {
    error: `employmentType must be one of ${EMPLOYMENT_TYPES.join(", ")}`,
  }),
  experienceMin: z
    .number({ error: "experienceMin must be a number" })
    .int()
    .min(0)
    .max(50),
  experienceMax: z
    .number({ error: "experienceMax must be a number" })
    .int()
    .min(0)
    .max(50),
  salaryMin: z.number().int().min(0).nullable().optional(),
  salaryMax: z.number().int().min(0).nullable().optional(),
};

// POST /api/jobs - every required field must be present
const createJobSchema = z.object(jobFields).strict();

// PUT /api/jobs/:id - send only the fields you want to change (status included)
const updateJobSchema = z
  .object({
    ...jobFields,
    status: z.enum(JOB_STATUSES, { error: "status must be OPEN or CLOSED" }),
  })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

// GET /api/jobs?keyword=node&location=Bengaluru&employmentType=FULL_TIME&experience=2
//              &sortBy=salary&sortOrder=desc&page=1&limit=10
const jobListQuerySchema = z
  .object({
    keyword: z.string().trim().min(1).max(100).optional(),
    location: z.string().trim().min(1).max(100).optional(),
    employmentType: z
      .enum(EMPLOYMENT_TYPES, {
        error: `employmentType must be one of ${EMPLOYMENT_TYPES.join(", ")}`,
      })
      .optional(),
    // the candidate's years of experience; matches jobs where min <= experience <= max
    experience: z.coerce.number().int().min(0).max(50).optional(),
    sortBy: z
      .enum(["createdAt", "salary"], {
        error: "sortBy must be createdAt or salary",
      })
      .default("createdAt"),
    sortOrder: z
      .enum(["asc", "desc"], { error: "sortOrder must be asc or desc" })
      .default("desc"),
    ...paginationFields,
  })
  .strict();

module.exports = {
  createJobSchema,
  updateJobSchema,
  jobListQuerySchema,
  EMPLOYMENT_TYPES,
  JOB_STATUSES,
};
