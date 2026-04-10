import { Request, Response } from 'express';
import Application from '../models/Application';
import { ObjectId } from 'mongodb';

interface AuthRequest extends Request {
  user?: any;
}

// @desc    Get all applications for the logged-in user
export const getApplications = async (req: AuthRequest, res: Response) => {
  try {
    const apps = await Application.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications' });
  }
};

// @desc    Create a new application manually
export const createApplication = async (req: AuthRequest, res: Response) => {
  try {
    const { company, role, status, jdLink, notes, salaryRange } = req.body;
    const app = await Application.create({
      user: req.user._id,
      company,
      role,
      status,
      jdLink,
      notes,
      salaryRange,
    });
    res.status(201).json(app);
  } catch (error) {
    res.status(500).json({ message: 'Error creating application' });
  }
};

// @desc    Update application (Move between Kanban columns)
export const updateApplication = async (req: AuthRequest, res: Response) => {
  try {
    if (typeof req.params.id !== 'string') {
      return res.status(400).json({ message: 'Invalid ID' });}
    const app = await Application.findOneAndUpdate(
      { _id: new ObjectId(req.params.id), user: req.user._id },
      req.body,
      { new: true }
    );
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json(app);
  } catch (error) {
    res.status(500).json({ message: 'Error updating application' });
  }
};

// @desc    Delete application
export const deleteApplication = async (req: AuthRequest, res: Response) => {
  try {
    if (typeof req.params.id !== 'string') {
  return res.status(400).json({ message: 'Invalid ID' });}

    const app = await Application.findOneAndDelete({ 
      _id: new ObjectId(req.params.id), 
      user: req.user._id 
    });
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application removed' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting application' });
  }
};