import { useEffect, useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import { tokenKey } from './services/api';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey));
  useEffect(() => {
    const sync = () => setToken(localStorage.getItem(tokenKey));
    window.addEventListener('storage', sync);
    window.addEventListener('session-ended', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('session-ended', sync);
    };
  }, []);
  function login(value) { localStorage.setItem(tokenKey, value); setToken(value); }
  function logout() { localStorage.removeItem(tokenKey); setToken(null); }
  return <>
    <Navbar expand="sm" className="desk-nav" collapseOnSelect>
      <Container><Navbar.Brand as={Link} to="/">Project Desk</Navbar.Brand>
        <Navbar.Toggle aria-controls="navigation" /><Navbar.Collapse id="navigation">
          <Nav className="ms-auto"><Nav.Link as={NavLink} end to="/">Home</Nav.Link>
            {token ? <>
              <Nav.Link as={NavLink} to="/projects">Projects</Nav.Link>
              <Nav.Link as={NavLink} to="/tasks">Tasks</Nav.Link>
              <Nav.Link as="button" onClick={logout}>Logout</Nav.Link>
            </> : <>
              <Nav.Link as={NavLink} to="/login">Login</Nav.Link><Nav.Link as={NavLink} to="/register">Register</Nav.Link>
            </>}
          </Nav></Navbar.Collapse>
      </Container>
    </Navbar>
    <Container as="main" className="py-5"><Routes>
      <Route path="/" element={<Home signedIn={!!token} />} />
      <Route path="/register" element={<Auth key="register" register />} />
      <Route path="/login" element={<Auth key="login" onLogin={login} />} />
      <Route element={token ? <Outlet key={token} /> : <Navigate replace to="/login" />}>
        <Route path="/tasks" element={<Tasks />} /><Route path="/projects" element={<Projects />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes></Container>
  </>;
}
