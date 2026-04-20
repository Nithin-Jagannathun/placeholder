import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { useDebounce } from '../hooks/useDebounce';
import { TaskCard, SearchBar } from '../components/SharedComponents';
import { toast } from 'react-toastify';
import { isBefore, startOfToday } from 'date-fns';

const schema = yup.object({
  title: yup.string().required('Quest title missing'),
  subject: yup.string().required('Requires a subject map'),
  topic: yup.string().required('Requires a topic'),
  deadline: yup.date().required('Deadline needed'),
  priority: yup.string().required()
}).required();

export const Tasks = () => {
  const { tasks, addTask, updateTaskStatus, deleteTask } = useTasks();
  const { subjects } = useSubjects();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { register, handleSubmit, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { priority: 'Medium', deadline: new Date().toISOString().split('T')[0] }
  });

  const onSubmit = (data) => {
    addTask({ ...data, status: 'Pending', deadline: data.deadline.toISOString() });
    toast.success('New quest logged!');
    reset();
  };

  const filteredTasks = useMemo(() => {
    let filtered = tasks;
    
    if (debouncedSearch) {
      filtered = filtered.filter(t => t.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || t.topic.toLowerCase().includes(debouncedSearch.toLowerCase()));
    }

    const today = startOfToday();

    switch(activeTab) {
      case 'Pending': return filtered.filter(t => t.status === 'Pending');
      case 'Completed': return filtered.filter(t => t.status === 'Completed');
      case 'Overdue': return filtered.filter(t => t.status !== 'Completed' && isBefore(new Date(t.deadline), today));
      case 'Revision': return filtered.filter(t => t.status === 'Revision');
      default: return filtered;
    }
  }, [tasks, debouncedSearch, activeTab]);

  return (
    <div>
      <h2 style={{ color: 'var(--color-primary)', textShadow: '2px 2px 0 var(--color-black)' }}>Quest Log</h2>

      <div className="rpg-window" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>New Quest</h3>
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
          <input {...register('title')} className="rpg-input" placeholder="Quest Title" style={{ gridColumn: '1 / -1' }}/>
          <select {...register('subject')} className="rpg-input">
            <option value="">Select Region (Subject)</option>
            {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
          <input {...register('topic')} className="rpg-input" placeholder="Topic Segment" />
          <input type="date" {...register('deadline')} className="rpg-input" />
          <select {...register('priority')} className="rpg-input">
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
          <button type="submit" className="rpg-btn" style={{ gridColumn: '1 / -1', justifySelf: 'start' }}>Add Quest</button>
        </form>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {['All', 'Pending', 'Completed', 'Overdue', 'Revision'].map(tab => (
          <button 
            key={tab} 
            className="rpg-btn" 
            style={{ background: activeTab === tab ? 'var(--color-secondary)' : 'var(--color-primary)' }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <SearchBar query={searchQuery} setQuery={setSearchQuery} placeholder="Search quests by title or topic..." />

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredTasks.length === 0 ? <p>No quests found in this category.</p> : filteredTasks.map(task => (
          <TaskCard key={task.id} task={task} onStatusChange={updateTaskStatus} onDelete={deleteTask} />
        ))}
      </div>
    </div>
  );
};
