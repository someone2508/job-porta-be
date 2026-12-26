const express = require("express");

const router = express.Router();
const {
  authenticateUser,
  authorizeRoles,
} = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middeware");
const {
  adminUsersQuerySchema,
  adminJobsQuerySchema,
} = require("../validators/admin.validator");
const adminController = require("../controllers/admin.controller");

// /api/admin/users?role=RECRUITER

router.get(
  "/users",
  authenticateUser,
  authorizeRoles("ADMIN"),
  validate(adminUsersQuerySchema, "query"),
  adminController.getUsers
);

router.get(
  "/jobs",
  authenticateUser,
  authorizeRoles("ADMIN"),
  validate(adminJobsQuerySchema, "query"),
  adminController.getJobs
);

module.exports = router;
