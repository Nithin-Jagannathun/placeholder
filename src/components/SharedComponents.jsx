import React from 'react';

export const SubjectCard = ({ subject, onDelete }) => {
  return (
    <div className="rpg-window" style={{ borderColor: subject.color || 'var(--color-white)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h3 style={{ color: subject.color || 'var(--color-white)' }}>{subject.name}</h3>
      <p style={{ flexGrow: 1, marginBottom: '1rem', fontSize: '0.9rem' }}>{subject.description}</p>
      {onDelete && (
        <button className="rpg-btn rpg-btn-danger" onClick={() => onDelete(subject.id)} style={{ alignSelf: 'flex-start' }}>
          Delete Subject
        </button>
      )}
    </div>
  );
};

export const TaskCard = ({ task, onStatusChange, onDelete }) => {
  return (
    <div className="rpg-window" style={{ marginBottom: '1rem', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--color-primary)' }}>{task.title}</h4>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: '#ccc' }}>
            {task.subject} | {task.topic}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.7rem', padding: '4px', border: '1px solid var(--color-white)' }}>Priority: {task.priority}</span>
            <span style={{ fontSize: '0.7rem', padding: '4px', border: '1px solid var(--color-white)' }}>Due: {new Date(task.deadline).toLocaleDateString()}</span>
            <span style={{ fontSize: '0.7rem', padding: '4px', border: '1px solid var(--color-white)', color: task.status === 'Completed' ? 'var(--color-primary)' : 'inherit' }}>Status: {task.status}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <select 
            className="rpg-input" 
            style={{ width: 'auto', fontSize: '0.7rem', padding: '4px' }}
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Revision">Need Revision</option>
          </select>
          <button className="rpg-btn rpg-btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export const SearchBar = ({ query, setQuery, placeholder="Search..." }) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <input 
        type="text" 
        className="rpg-input" 
        placeholder={placeholder} 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
};
