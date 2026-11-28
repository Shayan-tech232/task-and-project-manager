import { Alert, Button } from 'react-bootstrap';

export default function PageState({ state }) {
  return <>
    {state.error && <Alert variant="danger">{state.error} {state.failed && <Button size="sm" variant="outline-danger" onClick={state.refresh}>Retry</Button>}</Alert>}
    {state.loading && <p role="status">Loading workspace…</p>}
  </>;
}
