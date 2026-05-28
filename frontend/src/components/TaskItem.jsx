function dateLabel(d) {
  if (!d) return null;
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  if (d === today) return { label: 'Today', cls: 'today' };
  if (d === tomorrow) return { label: 'Tomorrow', cls: '' };
  if (d < today) return { label: d, cls: 'overdue' };
  return { label: d, cls: '' };
}

export default function TaskItem({ task, isNew, onToggle, onDelete }) {
  const { _id, text, completed, priority, category, dueDate } = task;
  const dl = dueDate ? dateLabel(dueDate) : null;

  return (
    <div className={`task-item ${priority.toLowerCase()} ${completed ? 'done' : ''} ${isNew ? 'new' : ''}`}>
      <button
        className={`check-btn ${completed ? 'checked' : ''}`}
        onClick={() => onToggle(_id, !completed)}
        aria-label="Toggle complete"
      >
        {completed && '✓'}
      </button>

      <div className="task-body">
        <div className={`task-text ${completed ? 'done' : ''}`}>{text}</div>
        <div className="task-meta">
          <span className="tag cat">📁 {category}</span>
          {dl && (
            <span className={`tag date ${dl.cls}`}>📅 {dl.label}</span>
          )}
        </div>
      </div>

      <div className="task-right">
        <span className={`priority-tag ${priority}`}>{priority}</span>
        <button className="del-btn" onClick={() => onDelete(_id)} aria-label="Delete task">
          🗑
        </button>
      </div>
    </div>
  );
}