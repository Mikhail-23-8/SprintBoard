import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, CheckCircle2, ClipboardList, Plus, Search, Sparkles } from "lucide-react";
import { createTask, deleteTask, getTasks, updateTask } from "./api";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

const columns = [
  { id: "todo", title: "To do", note: "Up next" },
  { id: "in-progress", title: "In progress", note: "Currently working" },
  { id: "done", title: "Done", note: "Nicely completed" }
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try { const result = await getTasks({ q: query, priority }); setTasks(result.data); setError(""); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [query, priority]);

  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [load]);

  const counts = useMemo(() => ({
    total: tasks.length,
    active: tasks.filter(t => t.status !== "done").length,
    done: tasks.filter(t => t.status === "done").length
  }), [tasks]);

  async function save(payload) {
    setBusy(true);
    try {
      if (modal?.task) await updateTask(modal.task._id, payload);
      else await createTask(payload);
      setModal(null); await load();
    } finally { setBusy(false); }
  }
  async function remove(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try { await deleteTask(task._id); await load(); } catch (err) { setError(err.message); }
  }
  async function advance(task) {
    const next = { todo: "in-progress", "in-progress": "done", done: "todo" }[task.status];
    try { await updateTask(task._id, { status: next }); await load(); } catch (err) { setError(err.message); }
  }

  const visible = tasks.filter(task => activeTab === "all" || task.status === activeTab);
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><ClipboardList size={19}/></span><span>Sprint<span className="brand-light">Board</span></span></a>
      <div className="side-label">WORKSPACE</div>
      <button className={`nav-item ${activeTab === "all" ? "selected" : ""}`} onClick={() => setActiveTab("all")}><ClipboardList size={17}/>All tasks<span>{counts.total}</span></button>
      <button className={`nav-item ${activeTab === "in-progress" ? "selected" : ""}`} onClick={() => setActiveTab("in-progress")}><Activity size={17}/>In progress</button>
      <button className={`nav-item ${activeTab === "done" ? "selected" : ""}`} onClick={() => setActiveTab("done")}><CheckCircle2 size={17}/>Completed</button>
      <div className="sidebar-bottom"><div className="tip-card"><Sparkles size={17}/><strong>Small steps add up.</strong><p>Keep your focus on what matters today.</p></div><div className="profile"><div className="avatar">S</div><div><strong>My workspace</strong><small>Personal board</small></div><span className="online-dot"/></div></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="today-label">YOUR PERSONAL WORKSPACE <span className="live-dot"/></div></header>
      <section className="welcome-row"><div><span className="eyebrow">OVERVIEW</span><h1>Good work starts here<span className="heading-period">.</span></h1><p className="subtitle">A little clarity goes a long way. What's on your list?</p></div><button className="button button-primary create-button" onClick={() => setModal({ task: null })}><Plus size={17}/> New task</button></section>

      <section className="stats-grid">
        <div className="stat-card"><div className="stat-icon purple"><ClipboardList size={18}/></div><span className="stat-label">Total tasks</span><strong>{counts.total}</strong><small>Across your workspace</small></div>
        <div className="stat-card"><div className="stat-icon orange"><Activity size={18}/></div><span className="stat-label">In motion</span><strong>{counts.active}</strong><small>Still on your plate</small></div>
        <div className="stat-card"><div className="stat-icon green"><CheckCircle2 size={18}/></div><span className="stat-label">Completed</span><strong>{counts.done}</strong><small>That's real progress</small></div>
      </section>

      <section className="board-section">
        <div className="board-heading"><div><span className="eyebrow">YOUR WORKFLOW</span><h2>Task board <span className="board-count">{visible.length}</span></h2></div><div className="filters"><label className="search-box"><Search size={16}/><input aria-label="Search tasks" placeholder="Search tasks..." value={query} onChange={e => setQuery(e.target.value)}/></label><select aria-label="Filter by priority" className="filter-select" value={priority} onChange={e => setPriority(e.target.value)}><option value="">All priorities</option><option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option></select></div></div>
        {error && <div className="error-banner" role="alert">{error} <button onClick={load}>Retry</button></div>}
        {loading ? <div className="loading-state">Loading your workspace...</div> : <div className="board-grid">{columns.map(column => {
          const items = visible.filter(task => task.status === column.id);
          return <section className="board-column" key={column.id}><div className="column-heading"><div><span className={`column-indicator ${column.id}`}/><h3>{column.title}</h3><span className="column-count">{items.length}</span></div><small>{column.note}</small></div>
            <div className="column-cards">{items.map(task => <TaskCard key={task._id} task={task} onEdit={() => setModal({ task })} onDelete={() => remove(task)} onStatus={advance}/>)}
              {!items.length && <div className="empty-column"><span><ArrowUpRight size={17}/></span><p>{query || priority ? "No matching tasks" : "Nothing here yet"}</p></div>}
            </div></section>;
        })}</div>}
      </section>
      <footer className="footer-note">Made for focused work <span>·</span> One task at a time.</footer>
    </main>
    {modal && <TaskForm task={modal.task} onSave={save} onClose={() => setModal(null)} busy={busy}/>}
  </div>;
}
