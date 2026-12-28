import applicationService from '../services/applicationService.js';

export const addApplication = async (req, res) => {
  // Jika user_id tidak dikirim, gunakan user yang sedang login
  const payload = { ...req.body, user_id: req.body.user_id ?? req.auth.id };
  const application = await applicationService.addApplication(payload);

  res.status(201).json({
    status: 'success',
    message: 'Application berhasil ditambahkan',
    data: application,
  });
};

export const getApplications = async (req, res) => {
  const applications = await applicationService.getApplications();

  res.status(200).json({ status: 'success', data: { applications } });
};

export const getApplicationById = async (req, res) => {
  const application = await applicationService.getApplicationById(req.params.id);

  res.status(200).json({ status: 'success', data: application });
};

export const getApplicationsByUserId = async (req, res) => {
  const applications = await applicationService.getApplicationsByUserId(req.params.userId);

  res.status(200).json({ status: 'success', data: { applications } });
};

export const getApplicationsByJobId = async (req, res) => {
  const applications = await applicationService.getApplicationsByJobId(req.params.jobId);

  res.status(200).json({ status: 'success', data: { applications } });
};

export const updateApplicationStatus = async (req, res) => {
  await applicationService.updateApplicationStatus(req.params.id, req.body);

  res.status(200).json({ status: 'success', message: 'Status application berhasil diperbarui' });
};

export const deleteApplication = async (req, res) => {
  await applicationService.deleteApplication(req.params.id);

  res.status(200).json({ status: 'success', message: 'Application berhasil dihapus' });
};
