import { fail } from '../middleware/errors.js';
import { ownedItem } from './workspace.js';

function nameFor(req, currentId) {
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim()) fail(400, 'Project name is required.');
  const trimmed = name.trim();
  if (req.space.projects.some(p => p.id !== currentId && p.name.toLowerCase() === trimmed.toLowerCase()))
    fail(400, 'You already have a project with that name.');
  return trimmed;
}

export function list(req, res) { res.json(req.space.projects); }
export async function get(req, res) { res.json(await ownedItem(req, 'projects', req.params.id)); }
export async function create(req, res) {
  const project = req.space.projects.create({ name: nameFor(req) });
  req.space.projects.push(project);
  await req.space.save();
  res.status(201).json(project);
}
export async function update(req, res) {
  const project = await ownedItem(req, 'projects', req.params.id);
  project.name = nameFor(req, project.id);
  await req.space.save();
  res.json(project);
}
export async function remove(req, res) {
  const project = await ownedItem(req, 'projects', req.params.id);
  req.space.tasks = req.space.tasks.filter(task => !task.project.equals(project._id));
  project.deleteOne();
  await req.space.save();
  res.sendStatus(204);
}
