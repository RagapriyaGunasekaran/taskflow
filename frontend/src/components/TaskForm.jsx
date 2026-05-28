import { useState } from 'react';

const CATEGORIES = ['General', 'Work', 'Personal', 'Study', 'Health', 'Shopping'];

export default function TaskForm({ onAdd }) {
  const [form, setForm] = useState({
    text: '', priority: 'Medium', category: 'General', dueDate: ''
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.text.trim()) return;
    onAdd(form);
    setForm({ text: '', priority: 'Medium', category: 'General', dueDate: '' });
  };

  return (
    <div className="add-panel">
      <div className="panel-label">New Task</div>
      <div className="task-input-wrap">
        <span className="input-icon">✎</span>
        <input
          name="text"
          className="task-input"
          placeholder="What needs to be done? Press Enter to add…"
          value={form.text}
          onChange={handle}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        />
      </div>
      <div className="form-controls">
        <select name="priority" className="form-select" value={form.priority} onChange={handle}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select name="category" className="form-select" value={form.category} onChange={handle}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input
          name="dueDate"
          className="form-date"
          type="date"
          value={form.dueDate}
          onChange={handle}
        />
        <button className="add-btn" onClick={handleSubmit}>+ Add</button>
      </div>
    </div>
  );
}