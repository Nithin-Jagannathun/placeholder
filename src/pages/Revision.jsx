import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useTasks } from '../hooks/useTasks';
import { TaskCard } from '../components/SharedComponents';
import { isSameDay } from 'date-fns';

export const Revision = () => {
  const [date, setDate] = useState(new Date());
  const { tasks, updateTaskStatus, deleteTask } = useTasks();

  const revisionTasks = tasks.filter(t => t.status === 'Revision');
  
  const tasksForSelectedDate = revisionTasks.filter(t => isSameDay(new Date(t.deadline), date));

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      if (revisionTasks.find(t => isSameDay(new Date(t.deadline), date))) {
        return 'highlighted-date';
      }
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--color-primary)', textShadow: '2px 2px 0 var(--color-black)' }}>Time Mage's Revision</h2>
      <style>
        {`
          .react-calendar { font-family: var(--font-body); background: var(--color-bg); color: var(--color-text); border: 4px solid var(--color-secondary); width: 100%; max-width: 500px; padding: 10px;}
          .react-calendar__navigation button { color: var(--color-white); font-family: var(--font-pixel); font-size: 0.6rem; }
          .react-calendar__navigation button:enabled:hover, .react-calendar__navigation button:enabled:focus { background-color: var(--color-secondary); }
          .react-calendar__month-view__days__day { color: var(--color-white); }
          .react-calendar__tile:enabled:hover, .react-calendar__tile:enabled:focus { background-color: var(--color-primary); }
          .react-calendar__tile--active { background-color: var(--color-primary) !important; color: white; }
          .highlighted-date { background-color: var(--color-accent) !important; color: white !important; font-weight: bold; }
        `}
      </style>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
        <div className="rpg-window" style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          <Calendar onChange={setDate} value={date} tileClassName={tileClassName} />
        </div>
        <div style={{ flex: '2 1 400px' }}>
          <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Revision for {date.toLocaleDateString()}</h3>
          {tasksForSelectedDate.length === 0 ? <p>No revision quests logged for this day. Rest easy, traveler.</p> : tasksForSelectedDate.map(t => (
            <TaskCard key={t.id} task={t} onStatusChange={updateTaskStatus} onDelete={deleteTask} />
          ))}
        </div>
      </div>
    </div>
  );
};
