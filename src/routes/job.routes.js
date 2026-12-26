const express = require("express");
const validate = require("../middlewares/validate.middeware");
const router = express.Router();
const {
  authenticateUser,
  authorizeRoles,
} = require("../middlewares/auth.middleware");
const {
  createJobSchema,
  updateJobSchema,
} = require("../validators/job.validator");
const jobController = require("../controllers/job.controller");
const { idParamSchema } = require("../validators/common.validator");
const {
  applyJobSchema,
  jobApplicationsQuerySchema,
} = require("../validators/application.validator");
const applicationController = require("../controllers/application.controller");

router.get(
  "/my-jobs",
  authenticateUser,
  authorizeRoles("RECRUITER"),
  jobController.getMyJobs
);

router.post(
  "/",
  authenticateUser,
  authorizeRoles("RECRUITER"),
  validate(createJobSchema),
  jobController.createJob
);

router.put(
  "/:id", // /api/job/123456 -> PUT
  authenticateUser,
  authorizeRoles("RECRUITER"),
  validate(idParamSchema, "params"),
  validate(updateJobSchema),
  jobController.updateJob
);

// application    // /api/job/:id/apply
router.post(
  "/:id/apply",
  authenticateUser,
  authorizeRoles("JOB_SEEKER"),
  validate(idParamSchema, "params"),
  validate(applyJobSchema),
  applicationController.applyForJob
);

// /api/job/:id/applications?status=REJECTED
router.get(
  "/:id/applications",
  authenticateUser,
  authorizeRoles("RECRUITER", "ADMIN"),
  validate(idParamSchema, "params"),
  validate(jobApplicationsQuerySchema, "query"),
  applicationController.getJobApplications
);

module.exports = router;
