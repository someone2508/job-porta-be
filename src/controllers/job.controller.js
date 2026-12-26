const jobService = require("../services/job.service");

async function createJob(req, res) {
  const job = await jobService.createJob(req.user.id, req.validated.body);
  res.status(201).json({
    message: "Job created successfully",
    data: job,
  });
}

async function getMyJobs(req, res) {
  const jobs = await jobService.getMyJobs(req.user.id);
  res.status(200).json({
    message: "jobs fetched successfully",
    data: jobs,
  });
}

async function updateJob(req, res) {
  const job = await jobService.updateJob(
    req.params.id,
    req.user.id,
    req.validated.body
  );

  res.status(200).json({
    message: "job updated successfully",
    data: job,
  });
}

module.exports = {
  createJob,
  getMyJobs,
  updateJob,
};
