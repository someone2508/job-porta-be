const userService = require("../services/user.service");

async function getProfile(req, res) {
  const user = await userService.getProfile(req.user.id);
  res.status(200).json({
    message: "user details fetched successfully",
    data: user,
  });
}

function updateProfile(req, res) {}

module.exports = {
  getProfile,
  updateProfile,
};
