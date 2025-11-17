const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { authMiddleware, requireRole } = require('../middleware/auth');

// list jobs with filters
router.get('/', async (req, res) => {
  const { q, location, skills, page = 1, limit = 10 } = req.query;
  const filter = { isActive: true };
  if (q) filter.$text = { $search: q };
  if (location) filter.location = { $regex: location, $options: 'i' };
  if (skills) filter.skills = { $all: skills.split(',') };
  const jobs = await Job.find(filter).skip((page-1)*limit).limit(Number(limit)).sort({ postedAt: -1 });
  res.json(jobs);
});

// get job
router.get('/:id', async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  res.json(job);
});

// create job (recruiter)
router.post('/', authMiddleware, requireRole('recruiter'), async (req, res) => {
  const jobData = { ...req.body, company: { id: req.user._id, name: req.user.company?.name || req.user.name, logoUrl: req.user.company?.logoUrl } };
  const job = await Job.create(jobData);
  res.status(201).json(job);
});

// update job
router.put('/:id', authMiddleware, requireRole('recruiter'), async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  if (String(job.company.id) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
  Object.assign(job, req.body);
  await job.save();
  res.json(job);
});

// delete job
router.delete('/:id', authMiddleware, requireRole('recruiter'), async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Not found' });
  if (String(job.company.id) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
  await job.remove();
  res.json({ message: 'Deleted' });
});

// recruiter jobs
router.get('/recruiter/me', authMiddleware, requireRole('recruiter'), async (req, res) => {
  const jobs = await Job.find({ 'company.id': req.user._id });
  res.json(jobs);
});

module.exports = router;