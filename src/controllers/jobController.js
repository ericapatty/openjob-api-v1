import jobService from '../services/jobService.js';

export const addJob = async (req, res) => {
  const { id } = await jobService.addJob(req.body);
  const job = await jobService.getJobById(id);

  res.status(201).json({
    status: 'success',
    message: 'Job berhasil ditambahkan',
    data: job,
  });
};

export const getJobs = async (req, res) => {
  const { title, 'company-name': companyName } = res.locals.query;
  const jobs = await jobService.getJobs({ title, companyName });

  res.status(200).json({ status: 'success', data: { jobs } });
};

export const getJobsByCompanyId = async (req, res) => {
  const jobs = await jobService.getJobsByCompanyId(req.params.companyId);

  res.status(200).json({ status: 'success', data: { jobs } });
};

export const getJobsByCategoryId = async (req, res) => {
  const jobs = await jobService.getJobsByCategoryId(req.params.categoryId);

  res.status(200).json({ status: 'success', data: { jobs } });
};

export const getJobById = async (req, res) => {
  const job = await jobService.getJobById(req.params.id);

  res.status(200).json({ status: 'success', data: job });
};

export const updateJob = async (req, res) => {
  await jobService.updateJob(req.params.id, req.body);

  res.status(200).json({ status: 'success', message: 'Job berhasil diperbarui' });
};

export const deleteJob = async (req, res) => {
  await jobService.deleteJob(req.params.id);

  res.status(200).json({ status: 'success', message: 'Job berhasil dihapus' });
};
