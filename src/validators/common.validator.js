const { z } = require("zod");

// Route parameters such as /api/jobs/:id always arrive as strings ("5").
// z.coerce.number() converts "5" -> 5 and rejects "abc".
const idParamSchema = z.object({
  id: z.coerce
    .number({ error: "ID must be a number" })
    .int()
    .positive("ID must be a positive number"),
});

// Reusable pagination fields for list endpoints: ?page=2&limit=10
const paginationFields = {
  page: z.coerce.number().int().min(1, "page must be at least 1").default(1),
  limit: z.coerce
    .number()
    .int()
    .min(1, "limit must be at least 1")
    .max(50, "limit cannot exceed 50")
    .default(10),
};

module.exports = { idParamSchema, paginationFields };
