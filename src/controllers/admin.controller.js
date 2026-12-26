const adminService = require("../services/admin.service");

async function getUsers(req, res) {
  const { users, pagination } = await adminService.getUsers(
    req.validated.query
  );

  res.status(200).json({
    message: "users fecthed successfully",
    data: users,
    pagination,
  });
}

async function getJobs(req, res) {
  const { jobs, pagination } = await adminService.getJobs(req.validated.query);

  res.status(200).json({
    message: "users fecthed successfully",
    data: jobs,
    pagination,
  });
}

module.exports = { getUsers, getJobs };
