import { Router } from 'express';
import { body, param, query, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

const router = Router();
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: 'Validation failed', errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  next();
};
const idRule = param('id').custom(value => mongoose.isValidObjectId(value)).withMessage('Invalid task id');
const taskRules = [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be 3–100 characters'),
  body('description').optional().isString().isLength({ max: 500 }).withMessage('Description must be at most 500 characters'),
  body('subject').optional().isString().isLength({ max: 60 }),
  body('priority').optional().isIn(['Low', 'Medium', 'High']),
  body('status').optional().isIn(['Pending', 'Completed']),
  body('dueDate').optional({ nullable: true, values: 'null' }).isISO8601().withMessage('Due date must be a valid date')
];

router.get('/', [query('status').optional().isIn(['Pending', 'Completed']), query('search').optional().isString().isLength({ max: 100 })], validate, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search?.trim()) filter.$or = [
      { title: { $regex: req.query.search.trim(), $options: 'i' } },
      { subject: { $regex: req.query.search.trim(), $options: 'i' } }
    ];
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json({ data: tasks });
  } catch (error) { next(error); }
});

router.get('/stats', async (_req, res, next) => {
  try {
    const [total, pending, completed, overdue] = await Promise.all([
      Task.countDocuments(), Task.countDocuments({ status: 'Pending' }), Task.countDocuments({ status: 'Completed' }),
      Task.countDocuments({ status: 'Pending', dueDate: { $lt: new Date() } })
    ]);
    res.json({ data: { total, pending, completed, overdue } });
  } catch (error) { next(error); }
});

router.post('/', taskRules, validate, async (req, res, next) => {
  try { const task = await Task.create(req.body); res.status(201).json({ message: 'Task created', data: task }); }
  catch (error) { next(error); }
});

router.patch('/:id', [idRule, ...taskRules.map(rule => rule.optional())], validate, async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task updated', data: task });
  } catch (error) { next(error); }
});

router.delete('/:id', [idRule, validate], async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (error) { next(error); }
});

export default router;
