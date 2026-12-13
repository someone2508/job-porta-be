const ApiError = require("../utils/ApiErros");
const { verifyToken } = require("../utils/jwt");

function authenticateUser(req, res, next) {
  console.log(req.headers);
  const token = req.headers.authorization;

  if (!token) {
    throw new ApiError(
      401,
      "Authentication required, please provide the auth token"
    );
  }

  const payload = verifyToken(token);

  req.user = {
    id: payload.id,
    role: payload.role,
  };

  console.log(payload);
  console.log(req.user);

  next();
}

module.exports = { authenticateUser };
