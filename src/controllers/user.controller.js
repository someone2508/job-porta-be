const userService = require("../services/user.service");

async function getProfile(req, res) {
  const user = await userService.getProfile(req.user.id);
  res.status(200).json({
    message: "user details fetched successfully",
    data: user,
  });
}

async function updateProfile(req, res) {
  const profile = await userService.updateProfile(
    req.user.id,
    req.validated.body
  );

  res.status(200).json({
    message: "User details have been updated successfully",
    data: profile,
  });
}

module.exports = {
  getProfile,
  updateProfile,
};
