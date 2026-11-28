import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { connectDatabase } from './config/database.js';
import protect from './middleware/protect.js';
import { errors } from './middleware/errors.js';
import { loadWorkspace } from './controllers/workspace.js';
import auth from './routes/auth.js';
import tasks from './routes/tasks.js';
import projects from './routes/projects.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith('replace_this')) {
  throw new Error('Set a private JWT_SECRET in .env before starting the API.');
}
await connectDatabase();
const app = express();
app.use(express.json({ limit: '32kb' }));
app.use('/api/auth', auth);
app.use('/api/projects', protect, loadWorkspace, projects);
app.use('/api/tasks', protect, loadWorkspace, tasks);
app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));
const indexFile = fileURLToPath(new URL('../client/dist/index.html', import.meta.url));
if (existsSync(indexFile)) {
  app.use(express.static(fileURLToPath(new URL('../client/dist/', import.meta.url))));
  app.get('/{*path}', (req, res) => res.sendFile(indexFile));
}
app.use(errors);
app.listen(process.env.PORT || 5000, () => console.log('Project Desk API on port', process.env.PORT || 5000));
