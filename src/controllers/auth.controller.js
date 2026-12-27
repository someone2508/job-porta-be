const authService = require("../services/auth.service");

async function register(req, res) {
  const result = await authService.registerUser(req.validated.body);
  res.status(201).json({
    message: "Registeration Successful",
    data: result,
  });
}

async function login(req, res) {
  console.log("REQ HEADERS =============");
  console.log(req.headers);
  const result = await authService.loginUser(req.validated.body);
  res.status(200).json({
    message: "Login Successful",
    data: result,
  });
}

async function me(req, res) {
  const user = await authService.getCurrentUser(req.user.id);
  res.status(200).json({
    message: "current user fected successfully",
    data: user,
  });
}

module.exports = {
  register,
  login,
  me,
};
