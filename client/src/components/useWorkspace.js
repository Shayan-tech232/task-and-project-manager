import { useEffect, useState } from 'react';
import { api, message } from '../services/api';

export default function useWorkspace(withTasks = false) {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    async function load() {
      setLoading(true); setFailed(false); setError('');
      try {
        const [p, t] = await Promise.all([api.get('/projects', options), withTasks && api.get('/tasks', options)]);
        if (controller.signal.aborted) return;
        setProjects(p.data); if (t) setTasks(t.data);
      } catch (err) {
        if (!controller.signal.aborted) { setError(message(err)); setFailed(true); }
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    load(); return () => controller.abort();
  }, [withTasks, revision]);
  function refresh() { setRevision(value => value + 1); }
  async function save(action, onSuccess) {
    setBusy(true); setError('');
    try { await action(); onSuccess?.(); setLoading(true); refresh(); }
    catch (err) { setError(message(err)); }
    finally { setBusy(false); }
  }
  return { projects, tasks, loading, busy, error, failed, refresh, save };
}
