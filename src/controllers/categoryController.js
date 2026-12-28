import categoryService from '../services/categoryService.js';

export const addCategory = async (req, res) => {
  const category = await categoryService.addCategory(req.body);

  res.status(201).json({
    status: 'success',
    message: 'Category berhasil ditambahkan',
    data: category,
  });
};

export const getCategories = async (req, res) => {
  const categories = await categoryService.getCategories();

  res.status(200).json({ status: 'success', data: { categories } });
};

export const getCategoryById = async (req, res) => {
  const category = await categoryService.getCategoryById(req.params.id);

  res.status(200).json({ status: 'success', data: category });
};

export const updateCategory = async (req, res) => {
  await categoryService.updateCategory(req.params.id, req.body);

  res.status(200).json({ status: 'success', message: 'Category berhasil diperbarui' });
};

export const deleteCategory = async (req, res) => {
  await categoryService.deleteCategory(req.params.id);

  res.status(200).json({ status: 'success', message: 'Category berhasil dihapus' });
};
