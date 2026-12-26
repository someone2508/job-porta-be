const express = require("express");
const { authenticateUser } = require("../middlewares/auth.middleware");
const userController = require("../controllers/user.controller");
const validate = require("../middlewares/validate.middeware");
const { updateProfileSchema } = require("../validators/user.validator");

const router = express.Router();

router.use(authenticateUser);

router.get("/profile", userController.getProfile);
router.put(
  "/profile",
  validate(updateProfileSchema),
  userController.updateProfile
);

module.exports = router;
