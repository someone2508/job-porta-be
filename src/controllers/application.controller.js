const app = require("../app");
const applicationService = require("../services/application.service");

async function applyForJob(req, res) {
  const application = await applicationService.applyForJob(
    req.validated.params.id,
    req.user.id,
    req.validated.body.coverLetter
  );

  res.status(201).json({
    message: "applied for the job successfully",
    data: application,
  });
}

async function getJobApplications(req, res) {
  const applications = await applicationService.getApplicationForJob(
    req.validated.params.id,
    req.user,
    req.validated.query.status
  );

  res.status(200).json({
    message: "applications fetched successfully",
    data: applications,
  });
}

module.exports = {
  applyForJob,
  getJobApplications,
};
