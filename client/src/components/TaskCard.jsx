import { CalendarDays, Check, Circle, Clock3, MoreHorizontal } from "lucide-react";

const statusLabels = { todo: "To do", "in-progress": "In progress", done: "Done" };
export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : null;
  return <article className={`task-card ${task.status === "done" ? "is-done" : ""}`}>
    <div className="task-top"><span className={`priority-dot ${task.priority}`}/><span className="priority-label">{task.priority} priority</span><button className="icon-button card-menu" onClick={onEdit} aria-label={`Edit ${task.title}`}><MoreHorizontal size={19}/></button></div>
    <button className="task-title-button" onClick={onEdit}><h3>{task.title}</h3></button>
    {task.description && <p className="task-description">{task.description}</p>}
    <div className="task-bottom">
      <button className={`status-pill ${task.status}`} onClick={() => onStatus(task)} title="Click to move to next status">
        {task.status === "done" ? <Check size={13}/> : task.status === "in-progress" ? <Clock3 size={13}/> : <Circle size={13}/>}
        {statusLabels[task.status]}
      </button>
      {due && <span className="due-date"><CalendarDays size={13}/>{due}</span>}
    </div>
    <button className="delete-link" onClick={onDelete}>Delete task</button>
  </article>;
}
