import { useState } from 'react';
import { Alert, Button, Card, Form } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { api, message } from '../services/api';

export default function Auth({ register = false, onLogin }) {
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const label = register ? 'Register' : 'Login';
  function change(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      if (register) {
        await api.post('/auth/register', values);
        navigate('/login', { state: { registered: true } });
      } else {
        const { data } = await api.post('/auth/login', { email: values.email, password: values.password });
        onLogin(data.token); navigate('/tasks');
      }
    } catch (err) { setError(message(err)); }
    finally { setBusy(false); }
  }
  return <Card body className="auth-card mx-auto">
    <h1>{label}</h1>
    {location.state?.registered && <Alert variant="success">Account created. Sign in below.</Alert>}
    {error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={submit}><fieldset disabled={busy}>
      {register && <Form.Group controlId="account-name"><Form.Label>Name</Form.Label><Form.Control required maxLength={80} name="name" value={values.name} onChange={change} autoComplete="name" /></Form.Group>}
      <Form.Group controlId="email"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" required value={values.email} onChange={change} autoComplete="email" /></Form.Group>
      <Form.Group controlId="password"><Form.Label>Password</Form.Label><Form.Control type="password" name="password" required minLength={register ? 8 : undefined} value={values.password} onChange={change} autoComplete={register ? 'new-password' : 'current-password'} /></Form.Group>
      <Button type="submit">{busy ? 'Please wait…' : label}</Button>
    </fieldset></Form>
    <Link className="d-block mt-3" to={register ? '/login' : '/register'}>{register ? 'Already registered? Login' : 'Create an account'}</Link>
  </Card>;
}
