import React from 'react';
import { useProgress } from '../hooks/useProgress';
import { ProgressChart } from '../components/ProgressChart';

export const Dashboard = () => {
  const { totalTasks, completedTasks, pendingTasks, overdueTasks, revisionTasks, completionPercentage } = useProgress();

  return (
    <div>
      <h2 style={{ color: 'var(--color-primary)', textShadow: '2px 2px 0 var(--color-black)' }}>Hero's Dashboard</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        <div className="rpg-window" style={{ textAlign: 'center' }}>
          <h4 style={{ color: 'var(--color-primary)' }}>Total Quests</h4>
          <p style={{ fontSize: '2rem' }}>{totalTasks}</p>
        </div>
        <div className="rpg-window" style={{ textAlign: 'center' }}>
          <h4 style={{ color: 'var(--color-primary)' }}>Completed</h4>
          <p style={{ fontSize: '2rem' }}>{completedTasks}</p>
        </div>
        <div className="rpg-window" style={{ textAlign: 'center' }}>
          <h4 style={{ color: 'var(--color-accent)' }}>Overdue</h4>
          <p style={{ fontSize: '2rem' }}>{overdueTasks}</p>
        </div>
        <div className="rpg-window" style={{ textAlign: 'center' }}>
          <h4 style={{ color: 'var(--color-secondary)' }}>Need Revision</h4>
          <p style={{ fontSize: '2rem' }}>{revisionTasks}</p>
        </div>
      </div>

      <ProgressChart 
        completionPercentage={completionPercentage} 
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
      />
    </div>
  );
};
