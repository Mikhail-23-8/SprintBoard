import { useEffect, useState } from "react";
import { X } from "lucide-react";

const empty = { title: "", description: "", status: "todo", priority: "medium", dueDate: "" };

export default function TaskForm({ task, onSave, onClose, busy }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(task ? {
      title: task.title, description: task.description || "", status: task.status,
      priority: task.priority, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
    } : empty);
    setError("");
  }, [task]);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault();
    if (form.title.trim().length < 2) return setError("Add a title with at least 2 characters.");
    try {
      await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    } catch (err) { setError(err.message); }
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <form className="task-form" onSubmit={submit}>
      <div className="modal-heading"><div><span className="eyebrow">{task ? "UPDATE ITEM" : "NEW ITEM"}</span><h2>{task ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <label>Task title<input autoFocus name="title" maxLength="100" value={form.title} onChange={change} placeholder="e.g. Prepare launch checklist" required /></label>
      <label>Description <span className="muted">(optional)</span><textarea name="description" maxLength="1000" rows="3" value={form.description} onChange={change} placeholder="Add a little more context..." /></label>
      <div className="form-grid">
        <label>Status<select name="status" value={form.status} onChange={change}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select></label>
        <label>Priority<select name="priority" value={form.priority} onChange={change}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
      </div>
      <label>Due date <span className="muted">(optional)</span><input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button disabled={busy} className="button button-primary">{busy ? "Saving..." : task ? "Save changes" : "Create task"}</button></div>
    </form>
  </div>;
}
