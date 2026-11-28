import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Home({ signedIn }) {
  return <section className="hero">
    <h1>Task and Project Manager</h1>
    <p>Group your tasks by project, set priorities and track what’s done.</p>
    <Button as={Link} variant="light" to={signedIn ? '/projects' : '/login'}>{signedIn ? 'Open projects' : 'Login'}</Button>
    <Button as={Link} variant="outline-light" className="ms-2" to={signedIn ? '/tasks' : '/register'}>{signedIn ? 'View tasks' : 'Register'}</Button>
  </section>;
}
