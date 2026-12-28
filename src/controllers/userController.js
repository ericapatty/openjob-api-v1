import userService from '../services/userService.js';

export const addUser = async (req, res) => {
  const user = await userService.addUser(req.body);

  res.status(201).json({
    status: 'success',
    message: 'User berhasil ditambahkan',
    data: user,
  });
};

export const getUserById = async (req, res) => {
  const user = await userService.getUserById(req.params.id);

  res.status(200).json({ status: 'success', data: user });
};
