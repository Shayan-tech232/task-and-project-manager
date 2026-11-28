import { useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import useWorkspace from '../components/useWorkspace';
import PageState from '../components/PageState';
import { api } from '../services/api';

export default function Projects() {
  const state = useWorkspace();
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  function reset() { setId(''); setName(''); }
  function submit(event) {
    event.preventDefault();
    state.save(() => id ? api.patch('/projects/' + id, { name }) : api.post('/projects', { name }), reset);
  }
  function remove(project) {
    if (window.confirm('Delete "' + project.name + '" and all its tasks?')) {
      state.save(() => api.delete('/projects/' + project._id), () => { if (id === project._id) reset(); });
    }
  }
  return <>
    <h1>Projects</h1><PageState state={state} />
    {!state.loading && !state.failed && <Row className="g-4">
      <Col lg={4}><Card body><h2>{id ? 'Edit project' : 'Add project'}</h2>
        <Form onSubmit={submit}><fieldset disabled={state.busy}>
          <Form.Group controlId="project-name"><Form.Label>Project name</Form.Label>
            <Form.Control value={name} onChange={e => setName(e.target.value)} required maxLength={100} /></Form.Group>
          <Button type="submit">{id ? 'Save changes' : 'Add project'}</Button>
          {id && <Button variant="link" onClick={reset}>Cancel</Button>}
        </fieldset></Form></Card></Col>
      <Col lg={8}>{!state.projects.length && <p>No projects yet. Add your first project to start creating tasks.</p>}
        {state.projects.map(p => <Card body key={p._id} className="mb-2">
          <h2>{p.name}</h2><div className="actions">
            <Button size="sm" variant="outline-primary" disabled={state.busy} onClick={() => { setId(p._id); setName(p.name); }}>Edit</Button>
            <Button size="sm" variant="outline-danger" disabled={state.busy} onClick={() => remove(p)}>Delete</Button>
          </div>
        </Card>)}</Col>
    </Row>}
  </>;
}
