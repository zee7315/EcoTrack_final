import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as api from '../services/api';

const STATUSES = ['Planning', 'In Progress', 'Completed', 'On Hold'];
const OFFLINE = 'Could not reach the server. Check that the backend and MongoDB are running.';

function ProjectForm({ initial, onSave, label }) {
  const [data, setData] = useState(initial || { title: '', description: '', status: 'Planning' });
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const set = e => setData({ ...data, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave(data);
      if (!initial) setData({ title: '', description: '', status: 'Planning' });
      setNote('Saved.');
    } catch { setNote(OFFLINE); }
    setBusy(false);
  };
  return (
    <form className="panel" onSubmit={submit}>
      <label>Title<input name="title" value={data.title} onChange={set} required minLength="3" maxLength="100" /></label>
      <label>Description<textarea name="description" rows="4" value={data.description} onChange={set} required minLength="10" maxLength="500" /></label>
      <label>Status<select name="status" value={data.status} onChange={set}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></label>
      <button disabled={busy}>{label}</button>
      <p role="status">{note}</p>
    </form>
  );
}

export function Projects() {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  useEffect(() => { api.fetchProjects().then(setList).catch(() => setError(OFFLINE)); }, []);
  const shown = (list || []).filter(p => (filter === 'All' || p.status === filter)
    && (p.title + p.description).toLowerCase().includes(query.toLowerCase()));
  const done = (list || []).filter(p => p.status === 'Completed').length;
  const add = async d => { const p = await api.createProject(d); setList(l => [p, ...(l || [])]); };
  return (
    <div className="wrap split">
      <section>
        <h1>Your projects</h1>
        {list && <><p>{done} of {list.length} completed</p><progress value={done} max={list.length || 1} /></>}
        <div className="row">
          <input aria-label="Search projects" placeholder="Search projects" value={query} onChange={e => setQuery(e.target.value)} />
          <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>{['All', ...STATUSES].map(s => <option key={s}>{s}</option>)}</select>
        </div>
        {error && <p role="alert">{error}</p>}
        {!list && !error && <p>Loading projects…</p>}
        {list && !shown.length && <p>{list.length ? 'No projects match. Try another search or status.' : 'No projects yet. Add your first one with the form.'}</p>}
        {shown.map(p => (
          <article className="item" key={p._id}>
            <h3><Link to={`/project/${p._id}`}>{p.title}</Link></h3>
            <span className="tag">{p.status}</span>
            <p>{p.description}</p>
          </article>
        ))}
      </section>
      <aside><h2>Add a project</h2><ProjectForm onSave={add} label="Add project" /></aside>
    </div>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const go = useNavigate();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.fetchProject(id).then(setProject).catch(() => setError('Project not found, or the server is offline.')); }, [id]);
  const remove = async () => {
    if (!window.confirm('Delete this project?')) return;
    try { await api.deleteProject(id); go('/projects'); } catch { setError(OFFLINE); }
  };
  return (
    <div className="wrap narrow">
      <Link to="/projects">Back to projects</Link>
      {error && <p role="alert">{error}</p>}
      {project && <>
        <h1>{project.title}</h1>
        <p>Started {new Date(project.createdAt).toLocaleDateString()}</p>
        <ProjectForm initial={project} label="Save changes" onSave={async ({ title, description, status }) => setProject(await api.updateProject(id, { title, description, status }))} />
        <button className="danger" onClick={remove}>Delete project</button>
      </>}
    </div>
  );
}
