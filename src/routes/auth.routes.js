const express = require("express");

const authController = require("../controllers/auth.controller");
const { authenticateUser } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middeware");
const { registerSchema, loginSchema } = require("../validators/auth.validator");
const { loginLimiter } = require("../middlewares/rateLimiter");

const router = express.Router();

router.post("/register", validate(registerSchema), authController.register);
router.post(
  "/login",
  validate(loginSchema),
  loginLimiter,
  authController.login
);
router.get("/me", authenticateUser, authController.me);

module.exports = router;
