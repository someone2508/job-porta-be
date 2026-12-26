const { pool } = require("../config/database");
const ApiError = require("../utils/ApiErros");
const jobService = require("../services/job.service");

async function applyForJob(jobId, applicationId, coverLetter) {
  const [jobs] = await pool.execute(
    `select id, status from jobs where id = ${jobId}`
  );

  if (jobs.length === 0) {
    throw new ApiError(404, "Jon not found");
  }
  if (jobs[0].status !== "OPEN") {
    throw new ApiError(
      400,
      "This job is closed and no longer accepting applications"
    );
  }

  const [existing] = await pool.execute(
    "select id from applications where job_id = ? and applicant_id = ?",
    [jobId, applicationId]
  );

  if (existing.length > 0) {
    throw new ApiError(409, "You have already applied for the job.");
  }

  try {
    const [result] = await pool.execute(
      "insert into applications (job_id, applicant_id, cover_letter) values (?, ?, ?)",
      [jobId, applicationId, coverLetter ?? null]
    );

    return getApplicationById(result.insertId);
  } catch (error) {
    throw error;
  }
}

async function getApplicationById(applicationId) {
  const [rows] = await pool.execute(
    `select
        a.id,
        a.job_id jobId,
        a.applicant_id as applicationId,
        a.cover_letter as coverLetter,
        a.status,
        a.applied_at as appliedAt,
        a.updated_at as updatedAt
    from applications a
        where a.id = ?`,
    [applicationId]
  );

  if (rows.length === 0) {
    throw new ApiError(404, "Application not found");
  }

  return rows[0];
}

async function getApplicationForJob(jobId, user, statusFilter) {
  if (user.role === "RECRUITER") {
    await jobService.getJobOwnedByRecruiter(jobId, user.id); // 403/404 error
  } else {
    // admin: only check that the job exists
    await jobService.getJobById(jobId);
  }

  let sql = `
    select
        a.id, a.status, a.cover_letter as coverLetter,
        a.applied_at as appliedAt, a.updated_at as updatedAt,
        u.id as applicantId, u.name as applicantName, u.email as applicantEmail,
        u.phone as applicantPhone, u.headline as applicantHeadline,
        u.experience_years as applicantExprienceYears
    from applications a
    join users u
    on u.id = a.applicant_id
    where a.job_id = ?
  `;
  let params = [jobId];

  if (statusFilter) {
    sql += " AND a.status = ?";
    params.push(statusFilter);
  }

  sql += " order by a.applied_at desc, a.id desc;";

  const [rows] = await pool.execute(sql, params);
  return rows;
}

module.exports = {
  applyForJob,
  getApplicationForJob,
};
