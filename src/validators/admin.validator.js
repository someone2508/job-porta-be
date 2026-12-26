const { z } = require("zod");
const { paginationFields } = require("./common.validator");

const adminUsersQuerySchema = z
  .object({
    role: z
      .enum(["JOB_SEEKER", "RECRUITER", "ADMIN"], {
        error: "role must be JOB_SEEKER, RECRUITER or ADMIN",
      })
      .optional(),
    ...paginationFields,
  })
  .strict();

const adminJobsQuerySchema = z
  .object({
    status: z
      .enum(["OPEN", "CLOSED"], { error: "status must be OPEN or CLOSED" })
      .optional(),
    ...paginationFields,
  })
  .strict();

module.exports = { adminUsersQuerySchema, adminJobsQuerySchema };
