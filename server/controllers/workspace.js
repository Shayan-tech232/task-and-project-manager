import mongoose from 'mongoose';
import Workspace from '../models/Workspace.js';
import { fail } from '../middleware/errors.js';

export async function loadWorkspace(req, res, next) {
  req.space = await Workspace.findOneAndUpdate({ owner: req.owner }, { $setOnInsert: { owner: req.owner } },
    { upsert: true, new: true, setDefaultsOnInsert: true });
  next();
}

export async function ownedItem(req, collection, id) {
  if (typeof id !== 'string' || !mongoose.isObjectIdOrHexString(id)) fail(400, 'Invalid resource ID.');
  const item = req.space[collection].id(id);
  if (item) return item;
  const label = collection === 'projects' ? 'Project' : 'Task';
  const foreign = await Workspace.exists({ owner: { $ne: req.owner }, [collection + '._id']: id });
  if (foreign) fail(403, label + ' belongs to another user.');
  fail(404, label + ' not found.');
}
