const { rateLimit } = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  keyGenerator: (req) => {
    return req.body.email;
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login atempts, Try again later.",
  },
});

module.exports = {
  loginLimiter,
};
