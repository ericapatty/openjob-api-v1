import companyService from '../services/companyService.js';

export const addCompany = async (req, res) => {
  const company = await companyService.addCompany(req.body);

  res.status(201).json({
    status: 'success',
    message: 'Company berhasil ditambahkan',
    data: company,
  });
};

export const getCompanies = async (req, res) => {
  const companies = await companyService.getCompanies();

  res.status(200).json({ status: 'success', data: { companies } });
};

export const getCompanyById = async (req, res) => {
  const company = await companyService.getCompanyById(req.params.id);

  res.status(200).json({ status: 'success', data: company });
};

export const updateCompany = async (req, res) => {
  await companyService.updateCompany(req.params.id, req.body);

  res.status(200).json({ status: 'success', message: 'Company berhasil diperbarui' });
};

export const deleteCompany = async (req, res) => {
  await companyService.deleteCompany(req.params.id);

  res.status(200).json({ status: 'success', message: 'Company berhasil dihapus' });
};
