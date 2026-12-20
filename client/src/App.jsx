import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, CheckCircle2, Circle, ClipboardList, Clock3, Plus, Search, Trash2, X } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const emptyForm = { title: '', description: '', subject: '', dueDate: '', priority: 'Medium' };

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json', ...options.headers }, ...options });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.errors?.map(e => e.message).join(', ') || payload.message || 'Request failed');
  return payload;
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0, overdue: 0 });
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const status = filter === 'All' ? '' : `&status=${filter}`;
      const [taskResult, statsResult] = await Promise.all([
        request(`/tasks?search=${encodeURIComponent(search)}${status}`), request('/tasks/stats')
      ]);
      setTasks(taskResult.data); setStats(statsResult.data);
    } catch (err) { setError(`${err.message}. Check that the API and MongoDB are running.`); }
  }, [filter, search]);

  useEffect(() => { const timer = setTimeout(load, 180); return () => clearTimeout(timer); }, [load]);
  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = task => { setEditing(task._id); setForm({ title: task.title, description: task.description || '', subject: task.subject || '', dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '', priority: task.priority }); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(emptyForm); };
  const saveTask = async event => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const payload = { ...form, subject: form.subject.trim() || 'General', dueDate: form.dueDate || null };
      await request(editing ? `/tasks/${editing}` : '/tasks', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      closeForm(); setNotice(editing ? 'Task updated successfully.' : 'Task added successfully.'); await load();
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  const toggleTask = async task => {
    try { await request(`/tasks/${task._id}`, { method: 'PATCH', body: JSON.stringify({ status: task.status === 'Completed' ? 'Pending' : 'Completed' }) }); await load(); }
    catch (err) { setError(err.message); }
  };
  const deleteTask = async id => {
    if (!window.confirm('Delete this task?')) return;
    try { await request(`/tasks/${id}`, { method: 'DELETE' }); setNotice('Task deleted.'); await load(); }
    catch (err) { setError(err.message); }
  };
  const visibleTasks = useMemo(() => tasks, [tasks]);
  const dateLabel = value => value ? new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : 'No due date';
  const isOverdue = task => task.status === 'Pending' && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString());

  return <main className="shell">
    <header className="topbar"><div className="brand"><div className="brand-icon"><BookOpen size={21}/></div><span>campus<span className="brand-accent">mate</span></span></div><span className="top-note">STUDENT WORKSPACE</span></header>
    <section className="welcome"><div><p className="eyebrow">YOUR STUDY SPACE</p><h1>Make every day <em>count.</em></h1><p className="subheading">Keep your assignments, projects and deadlines in one calm place.</p></div><button className="primary" onClick={openCreate}><Plus size={18}/> Add a task</button></section>
    <section className="stats-grid">
      <Stat icon={<ClipboardList/>} label="Total tasks" value={stats.total} tone="blue"/>
      <Stat icon={<Clock3/>} label="Pending" value={stats.pending} tone="amber"/>
      <Stat icon={<CheckCircle2/>} label="Completed" value={stats.completed} tone="green"/>
      <Stat icon={<Clock3/>} label="Overdue" value={stats.overdue} tone="rose"/>
    </section>
    <section className="task-section"><div className="section-heading"><div><p className="eyebrow">STAY ON TRACK</p><h2>Your tasks</h2></div><span className="task-count">{visibleTasks.length} {visibleTasks.length === 1 ? 'item' : 'items'}</span></div>
      <div className="toolbar"><div className="filters">{['All', 'Pending', 'Completed'].map(item => <button key={item} className={`filter ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item}</button>)}</div><label className="search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks or subjects"/></label></div>
      {error && <div className="alert error"><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss"><X size={16}/></button></div>}
      {notice && <div className="alert success"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Dismiss"><X size={16}/></button></div>}
      <div className="task-list">{visibleTasks.length === 0 ? <div className="empty"><div className="empty-icon"><ClipboardList size={25}/></div><h3>No tasks found</h3><p>{search ? 'Try another search term.' : 'Add your first task and make a plan.'}</p><button className="text-button" onClick={openCreate}>Create a task <Plus size={15}/></button></div> : visibleTasks.map(task => <article className={`task-card ${task.status === 'Completed' ? 'is-complete' : ''}`} key={task._id}>
        <button className={`check-button ${task.status === 'Completed' ? 'checked' : ''}`} onClick={() => toggleTask(task)} aria-label={task.status === 'Completed' ? 'Mark pending' : 'Mark completed'}>{task.status === 'Completed' ? <Check size={16}/> : <Circle size={19}/>}</button>
        <div className="task-main"><div className="task-title-row"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div><p className="task-description">{task.description || 'No description added.'}</p><div className="task-meta"><span><BookOpen size={13}/>{task.subject || 'General'}</span><span className={isOverdue(task) ? 'overdue' : ''}><Clock3 size={13}/>{isOverdue(task) ? 'Overdue · ' : ''}{dateLabel(task.dueDate)}</span></div></div>
        <div className="task-actions"><button onClick={() => openEdit(task)} className="edit-action">Edit</button><button onClick={() => deleteTask(task._id)} className="icon-action" aria-label="Delete task"><Trash2 size={16}/></button></div>
      </article>)}</div>
    </section>
    <footer>Built for focused students <span>·</span> CampusMate MERN Project</footer>
    {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) closeForm(); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><p className="eyebrow">TASK DETAILS</p><h2 id="modal-title">{editing ? 'Edit task' : 'Create a task'}</h2></div><button className="icon-action" onClick={closeForm} aria-label="Close"><X/></button></div><form onSubmit={saveTask} className="task-form"><label>Task title<input required minLength="3" maxLength="100" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Prepare DBMS assignment"/></label><label>Description<textarea maxLength="500" rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Add a few details..."/></label><div className="form-row"><label>Subject<input maxLength="60" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Data Science"/></label><label>Due date<input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })}/></label></div><label>Priority<select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label><div className="form-actions"><button type="button" className="secondary" onClick={closeForm}>Cancel</button><button className="primary" disabled={busy}>{busy ? 'Saving...' : editing ? 'Save changes' : 'Create task'}</button></div></form></section></div>}
  </main>;
}
function Stat({ icon, label, value, tone }) { return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></article>; }
export default App;
