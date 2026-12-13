const bcrypt = require("bcrypt");
const { pool } = require("../config/database");
const ApiError = require("../utils/ApiErros");
const { generateToken } = require("../utils/jwt");

async function registerUser({ name, email, password, role, phone, company }) {
  // check if the email is already used by some other user
  const [existingUsers] = await pool.execute(
    "SELECT id FROM users WHERE email = ?",
    [email]
  );

  if (existingUsers.length > 0) {
    throw new ApiError(409, "An account with this email already exists");
  }

  // encrypt the password
  const passwordHash = await bcrypt.hash(password, 10);

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // user creation
    const [userResult] = await connection.execute(
      "INSERT INTO users (name, email, password_hash, role, phone) values (?, ?, ?, ?, ?)",
      [name, email, passwordHash, role, phone ?? null]
    );

    const userId = userResult.insertId;

    if (role === "RECRUITER") {
      await connection.execute(
        "INSERT INTO companies (recruited_id, name, description, website) values (?, ?, ?, ?)",
        [
          userId,
          company.name,
          company.description ?? null,
          company.website ?? null,
        ]
      );
    }

    await connection.commit();

    const user = {
      id: userId,
      name,
      email,
      role,
    };

    return {
      user,
      token: generateToken(user),
    };
  } catch (error) {
    connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function loginUser({ email, password }) {
  const [rows] = await pool.execute(
    "select id, name, email, role, password_hash from users where email = ?",
    [email]
  );

  const user = rows[0];

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  return {
    user: safeUser,
    token: generateToken(safeUser),
  };
}

async function getCurrentUser(userId) {
  const [rows] = await pool.execute(
    "select id, name, email, role, created_at from users where id = ?",
    [userId]
  );

  if (rows.length === 0) {
    throw new ApiError(404, "User not found");
  }

  return rows[0];
}

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
};
