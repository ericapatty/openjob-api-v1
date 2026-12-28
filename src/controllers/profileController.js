import applicationService from '../services/applicationService.js';
import bookmarkService from '../services/bookmarkService.js';
import userService from '../services/userService.js';

export const getProfile = async (req, res) => {
  const user = await userService.getUserById(req.auth.id);

  res.status(200).json({ status: 'success', data: user });
};

export const getProfileApplications = async (req, res) => {
  const applications = await applicationService.getApplicationsByUserId(req.auth.id);

  res.status(200).json({ status: 'success', data: { applications } });
};

export const getProfileBookmarks = async (req, res) => {
  const bookmarks = await bookmarkService.getBookmarksByUserId(req.auth.id);

  res.status(200).json({ status: 'success', data: { bookmarks } });
};
