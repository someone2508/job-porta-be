const isDevelopment = process.env.NODE_ENV === "development";
const isProduction = process.env.NODE_ENV === "production";
const isStaging = process.env.NODE_ENV === "staging";

module.exports = {
  isDevelopment,
  isProduction,
  isStaging,
};
