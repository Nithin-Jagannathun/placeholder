import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';
import { isBefore, startOfToday } from 'date-fns';

export const useProgress = () => {
  const { tasks, topics } = useContext(StudyContext);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  
  const today = startOfToday();
  const overdueTasks = tasks.filter(t => t.status !== 'Completed' && isBefore(new Date(t.deadline), today)).length;
  const revisionTasks = tasks.filter(t => t.status === 'Revision').length; // Or topic statuses

  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    revisionTasks,
    completionPercentage,
  };
};
