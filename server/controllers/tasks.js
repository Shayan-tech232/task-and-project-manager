import { ownedItem } from './workspace.js';
import { fail } from '../middleware/errors.js';

async function applyFields(req, task, creating) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) fail(400, 'Enter task details.');
  if (creating || 'project' in body) task.project = (await ownedItem(req, 'projects', body.project))._id;
  if (creating && typeof body.title !== 'string') fail(400, 'Enter a title of at least 3 characters.');
  for (const key of ['title', 'description', 'priority', 'status']) {
    if (!(key in body)) continue;
    if (typeof body[key] !== 'string') fail(400, 'Invalid ' + key + '.');
    task[key] = body[key];
  }
}

export function list(req, res) { res.json(req.space.tasks); }
export async function get(req, res) { res.json(await ownedItem(req, 'tasks', req.params.id)); }
export async function create(req, res) {
  const task = req.space.tasks.create({ owner: req.owner });
  await applyFields(req, task, true);
  req.space.tasks.push(task);
  await req.space.save();
  res.status(201).json(task);
}
export async function update(req, res) {
  const task = await ownedItem(req, 'tasks', req.params.id);
  await applyFields(req, task, false);
  await req.space.save();
  res.json(task);
}
export async function remove(req, res) {
  const task = await ownedItem(req, 'tasks', req.params.id);
  task.deleteOne();
  await req.space.save();
  res.sendStatus(204);
}
