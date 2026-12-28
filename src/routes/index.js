import { Router } from 'express';
import authenticate from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';

import { addUserSchema } from '../validators/user.js';
import { loginSchema, refreshTokenSchema } from '../validators/authentication.js';
import { addCompanySchema, updateCompanySchema } from '../validators/company.js';
import { categorySchema } from '../validators/category.js';
import { addJobSchema, updateJobSchema, searchJobsQuerySchema } from '../validators/job.js';
import { addApplicationSchema, updateApplicationSchema } from '../validators/application.js';

import * as users from '../controllers/userController.js';
import * as authentications from '../controllers/authenticationController.js';
import * as companies from '../controllers/companyController.js';
import * as categories from '../controllers/categoryController.js';
import * as jobs from '../controllers/jobController.js';
import * as applications from '../controllers/applicationController.js';
import * as bookmarks from '../controllers/bookmarkController.js';
import * as profile from '../controllers/profileController.js';

const router = Router();

// ---------- Users ----------
router.post('/users', validate(addUserSchema), users.addUser);
router.get('/users/:id', users.getUserById);

// ---------- Authentications ----------
router.post('/authentications', validate(loginSchema), authentications.login);
router.put('/authentications', validate(refreshTokenSchema), authentications.refreshAuthentication);
router.delete('/authentications', authenticate, validate(refreshTokenSchema), authentications.logout);

// ---------- Companies ----------
router.get('/companies', companies.getCompanies);
router.get('/companies/:id', companies.getCompanyById);
router.post('/companies', authenticate, validate(addCompanySchema), companies.addCompany);
router.put('/companies/:id', authenticate, validate(updateCompanySchema), companies.updateCompany);
router.delete('/companies/:id', authenticate, companies.deleteCompany);

// ---------- Categories ----------
router.get('/categories', categories.getCategories);
router.get('/categories/:id', categories.getCategoryById);
router.post('/categories', authenticate, validate(categorySchema), categories.addCategory);
router.put('/categories/:id', authenticate, validate(categorySchema), categories.updateCategory);
router.delete('/categories/:id', authenticate, categories.deleteCategory);

// ---------- Jobs ----------
router.get('/jobs', validate(searchJobsQuerySchema, 'query'), jobs.getJobs);
router.get('/jobs/company/:companyId', jobs.getJobsByCompanyId);
router.get('/jobs/category/:categoryId', jobs.getJobsByCategoryId);
router.get('/jobs/:id', jobs.getJobById);
router.post('/jobs', authenticate, validate(addJobSchema), jobs.addJob);
router.put('/jobs/:id', authenticate, validate(updateJobSchema), jobs.updateJob);
router.delete('/jobs/:id', authenticate, jobs.deleteJob);

// ---------- Bookmarks (pola /jobs/:jobId/bookmark) ----------
router.post('/jobs/:jobId/bookmark', authenticate, bookmarks.addBookmark);
router.get('/jobs/:jobId/bookmark/:id', authenticate, bookmarks.getBookmarkById);
router.delete('/jobs/:jobId/bookmark', authenticate, bookmarks.deleteBookmark);
router.get('/bookmarks', authenticate, bookmarks.getBookmarks);

// ---------- Applications ----------
router.post('/applications', authenticate, validate(addApplicationSchema), applications.addApplication);
router.get('/applications', authenticate, applications.getApplications);
router.get('/applications/user/:userId', authenticate, applications.getApplicationsByUserId);
router.get('/applications/job/:jobId', authenticate, applications.getApplicationsByJobId);
router.get('/applications/:id', authenticate, applications.getApplicationById);
router.put('/applications/:id', authenticate, validate(updateApplicationSchema), applications.updateApplicationStatus);
router.delete('/applications/:id', authenticate, applications.deleteApplication);

// ---------- Profile ----------
router.get('/profile', authenticate, profile.getProfile);
router.get('/profile/applications', authenticate, profile.getProfileApplications);
router.get('/profile/bookmarks', authenticate, profile.getProfileBookmarks);

export default router;
