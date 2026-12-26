const ApiError = require("../utils/ApiErros");
const { pool } = require("../config/database");

async function getJobById(jobId) {
  const [rows] = await pool.execute(
    `select
        j.id,
        j.title,
        j.description,
        j.location,
        j.employment_type,
        j.experience_min,
        j.experience_max,
        j.salary_min, j.salary_max,
        j.status, j.created_at,
        c.id as companyId, c.name as companyName,
        c.description
    from jobs j 
        join companies c
        on c.id = j.company_id
        where j.id = ?`,
    [jobId]
  );

  if (rows.length === 0) {
    throw new ApiError(404, "Job not found");
  }

  return rows[0];
}

async function createJob(recruiterId, jobData) {
  const { experienceMin, experienceMax, salaryMin, salaryMax } = jobData;

  if (experienceMin > experienceMax)
    throw new ApiError(
      400,
      "experienceMin cannot be greater then experienceMax"
    );

  if (salaryMin != null && salaryMax != null && salaryMin > salaryMax)
    throw new ApiError(400, "salaryMin cannot be greater then salaryMax");

  const [companies] = await pool.execute(
    "select id from companies where recuriter_id = ?",
    [recruiterId]
  );
  if (companies.length === 0) {
    throw new ApiError(400, "You need a company profile before posting jobs");
  }

  const { title, description, location, employmentType } = jobData;

  const [result] = await pool.execute(
    `insert into jobs 
    (company_id, title, description, location, employment_type, experience_min, experience_max, salary_min, salary_max)
    values (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      companies[0].id,
      title,
      description,
      location,
      employmentType,
      experienceMin,
      experienceMax,
      salaryMin ?? null,
      salaryMax ?? null,
    ]
  );

  return getJobById(result.insertId);
}

async function getMyJobs(recruiterId) {
  const [jobs] = await pool.execute(
    `select
      j.id,
      j.title,
      j.description,
      j.location,
      j.employment_type,
      j.experience_min,
      j.experience_max,
      j.salary_min, j.salary_max,
      j.status, j.created_at,
      c.id as companyId, c.name as companyName,
      c.description,
      count(a.id) as applicationCnt
    from jobs j
    join companies c
    on j.company_id = c.id
    left join applications a
    on a.job_id = j.id
    where c.recuriter_id = ?
    group by j.id
    order by j.created_at desc`,
    [recruiterId]
  );

  return jobs;
}

async function getJobOwnedByRecruiter(jobId, recruiterId) {
  const [rows] = await pool.execute(
    `
    select * from jobs j
    join companies c
    on c.id = j.company_id
    where j.id = ?
  `,
    [jobId]
  );

  if (rows.length === 0) {
    throw new ApiError(404, "Job not found");
  }
  const job = rows[0];

  console.log("job : ", JSON.stringify(job));
  console.log("recruiterId : ", recruiterId);

  if (job.recuriter_id !== recruiterId) {
    throw new ApiError(403, "You can only manage job posting that you created");
  }

  return job;
}

async function updateJob(jobId, recruiterId, updatebody) {
  const job = await getJobOwnedByRecruiter(jobId, recruiterId);

  console.log(job);

  const updateJob = {
    title: updatebody.title ?? job.title,
    description: updatebody.description ?? job.description,
    location: updatebody.location ?? job.location,
    employmentType: updatebody.employmentType ?? job.employment_type,
    experienceMin: updatebody.experienceMin ?? job.experience_min,
    experienceMax: updatebody.experienceMax ?? job.experience_max,
    salaryMax: updatebody.salaryMax ?? job.salary_min,
    salaryMin: updatebody.salaryMin ?? job.salary_max,
    status: updatebody.status ?? job.status,
  };

  console.log(updateJob);

  await pool.execute(
    `update jobs
    set title = ?, description = ?, location = ?, employment_type = ?,
    experience_min = ?, experience_max = ?, salary_min = ?, salary_max = ?, status = ?
    where id = ?`,
    [
      updateJob.title,
      updateJob.description,
      updateJob.location,
      updateJob.employmentType,
      updateJob.experienceMin,
      updateJob.experienceMax,
      updateJob.salaryMin,
      updateJob.salaryMax,
      updateJob.status,
      jobId,
    ]
  );

  return getJobById(jobId);
}

module.exports = {
  createJob,
  getJobById,
  getMyJobs,
  updateJob,
  getJobOwnedByRecruiter,
};
