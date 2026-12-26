const { pool } = require("../config/database");

async function getUsers({ role, page, limit }) {
  const whereClause = role ? "where role = ?" : "";
  const params = role ? [role] : [];
  const offset = (page - 1) * 10;

  const [users] = await pool.execute(
    `select * from users
    ${whereClause}
    order by id asc
    LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  const [countRows] = await pool.execute(
    `select count(*) as total from users ${whereClause}`,
    params
  );

  return {
    users,
    pagination: buildPagination(page, limit, countRows[0].total),
  };
}

async function getJobs({ status, page, limit }) {
  const whereClause = status ? "where j.status = ?" : "";
  const params = status ? [status] : [];
  const offset = (page - 1) * limit;

  const [jobs] = await pool.execute(
    `select * from jobs j
    join companies c on c.id = j.company_id
    join users u on u.id = c.recuriter_id
    ${whereClause}
    order by j.created_at desc, j.id desc
    limit ? offset ?`,
    [...params, limit, offset]
  );

  const [countRows] = await pool.execute(
    `select count(*) as total from jobs ${whereClause}`,
    params
  );

  return { jobs, pagination: buildPagination(page, limit, countRows[0].total) };
}

function buildPagination(page, limit, total) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

module.exports = {
  getUsers,
  getJobs,
};

// limit = 10, page = 3
// page-1 * limit
