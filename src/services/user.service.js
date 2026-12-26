const { pool } = require("../config/database");
const ApiError = require("../utils/ApiErros");

async function getProfile(userId) {
  const [rows] = await pool.execute(
    `select
        u.id, u.name, u.email, u.role, u.phone, u.headline,
        u.experience_years as experienceYears,
        u.created_at, u.updated_at,
        c.id as companyId, c.name as companyName,
        c.description as companyDescription, c.website as companyWebsite
    from users u
        left join companies c on c.recuriter_id = u.id
        where u.id = ?`,
    [userId]
  );

  if (rows.length === 0) {
    throw new ApiError(400, "User not found");
  }

  const {
    companyId,
    companyName,
    companyDescription,
    companyWebsite,
    ...user
  } = rows[0];

  user.company = companyId
    ? {
        id: companyId,
        description: companyDescription,
        website: companyWebsite,
      }
    : null;

  return user;
}

async function updateProfile(userId, updates) {
  const [rows] = await pool.execute(
    "select name, phone, headline, experience_years from users where id = ?",
    [userId]
  );

  if (rows.length === 0) {
    throw new ApiError(404, "User not found");
  }

  const current = rows[0];

  const name = updates.name !== undefined ? updates.name : current.name;
  const phone = updates.phone !== undefined ? updates.phone : current.phone;
  const headline =
    updates.headline !== undefined ? updates.headline : current.headline;
  const experienceYears =
    updates.experienceYears !== undefined
      ? updates.experienceYears
      : current.experience_years;

  await pool.execute(
    "UPDATE users set name = ?, phone = ?, headline = ?, experience_years = ? where id = ?",
    [name, phone, headline, experienceYears, userId]
  );

  return getProfile(userId);
}

module.exports = {
  getProfile,
  updateProfile,
};
