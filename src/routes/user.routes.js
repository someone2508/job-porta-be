const express = require("express");
const { authenticateUser } = require("../middlewares/auth.middleware");
const userController = require("../controllers/user.controller");

const router = express.Router();

router.use(authenticateUser);

router.get("/profile", userController.getProfile);

module.exports = router;
