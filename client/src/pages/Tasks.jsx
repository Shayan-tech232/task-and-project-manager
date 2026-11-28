import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, Col, Form, Row } from 'react-bootstrap';
import PageState from '../components/PageState';
import useWorkspace from '../components/useWorkspace';
import { api } from '../services/api';

const empty = { title: '', description: '', project: '', priority: 'medium', status: 'pending' };

export default function Tasks() {
  const state = useWorkspace(true);
  const [id, setId] = useState('');
  const [form, setForm] = useState(empty);
  const names = new Map(state.projects.map(p => [p._id, p.name]));
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  function reset() { setId(''); setForm(empty); }
  function edit(task) {
    const { title, description, project, priority, status } = task;
    setId(task._id); setForm({ title, description, project, priority, status });
  }
  function submit(e) {
    e.preventDefault();
    state.save(() => id ? api.patch('/tasks/' + id, form) : api.post('/tasks', form), reset);
  }
  function clearIfEditing(task) { if (id === task._id) reset(); }
  function remove(task) {
    if (window.confirm('Delete "' + task.title + '"?'))
      state.save(() => api.delete('/tasks/' + task._id), () => clearIfEditing(task));
  }
  return <>
    <h1>Tasks</h1><PageState state={state} />
    {!state.loading && !state.failed && (!state.projects.length ?
      <Card body><p>Create a project before adding your first task.</p><Link to="/projects">Open projects →</Link></Card> :
      <Row className="g-4"><Col lg={4}><Card body>
        <h2>{id ? 'Edit task' : 'Add task'}</h2>
        <Form onSubmit={submit}><fieldset disabled={state.busy}>
          <Form.Group controlId="task-title"><Form.Label>Title</Form.Label><Form.Control name="title" required minLength={3} maxLength={150} value={form.title} onChange={change} /></Form.Group>
          <Form.Group controlId="description"><Form.Label>Description</Form.Label><Form.Control as="textarea" rows={2} maxLength={2000} name="description" value={form.description} onChange={change} /></Form.Group>
          <Form.Group controlId="project"><Form.Label>Project</Form.Label><Form.Select required name="project" value={form.project} onChange={change}>
            <option value="">Select a project</option>{state.projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </Form.Select></Form.Group>
          <Form.Group controlId="priority"><Form.Label>Priority</Form.Label><Form.Select name="priority" value={form.priority} onChange={change}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </Form.Select></Form.Group>
          <Form.Group controlId="status"><Form.Label>Status</Form.Label><Form.Select name="status" value={form.status} onChange={change}>
            <option value="pending">Pending</option><option value="done">Done</option>
          </Form.Select></Form.Group>
          <Button type="submit">{id ? 'Save changes' : 'Add task'}</Button>{id && <Button variant="link" onClick={reset}>Cancel</Button>}
        </fieldset></Form></Card></Col>
        <Col lg={8}>{!state.tasks.length && <p>No tasks yet. Add a task to one of your projects.</p>}
          {state.tasks.map(t => <Card body key={t._id} className="mb-2">
            <div className="task-head"><h2>{t.title}</h2><Badge bg={t.status === 'done' ? 'success' : 'secondary'}>{t.status}</Badge></div>
            <p className="text-secondary">{names.get(t.project)} · {t.priority} priority</p>
            {t.description && <p className="description">{t.description}</p>}
            <div className="actions">
              {t.status === 'pending' && <Button size="sm" variant="outline-success" disabled={state.busy} onClick={() =>
                state.save(() => api.patch('/tasks/' + t._id, { status: 'done' }), () => clearIfEditing(t))}>Mark done</Button>}
              <Button size="sm" variant="outline-primary" disabled={state.busy} onClick={() => edit(t)}>Edit</Button>
              <Button size="sm" variant="outline-danger" disabled={state.busy} onClick={() => remove(t)}>Delete</Button>
            </div>
          </Card>)}</Col></Row>)}
  </>;
}
