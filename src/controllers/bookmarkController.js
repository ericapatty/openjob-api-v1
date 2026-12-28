import bookmarkService from '../services/bookmarkService.js';

export const addBookmark = async (req, res) => {
  const bookmark = await bookmarkService.addBookmark(req.auth.id, req.params.jobId);

  res.status(201).json({
    status: 'success',
    message: 'Bookmark berhasil ditambahkan',
    data: bookmark,
  });
};

export const getBookmarkById = async (req, res) => {
  const { jobId, id } = req.params;
  const bookmark = await bookmarkService.getBookmarkById(id, req.auth.id, jobId);

  res.status(200).json({ status: 'success', data: bookmark });
};

export const deleteBookmark = async (req, res) => {
  await bookmarkService.deleteBookmark(req.auth.id, req.params.jobId);

  res.status(200).json({ status: 'success', message: 'Bookmark berhasil dihapus' });
};

export const getBookmarks = async (req, res) => {
  const bookmarks = await bookmarkService.getBookmarksByUserId(req.auth.id);

  res.status(200).json({ status: 'success', data: { bookmarks } });
};
