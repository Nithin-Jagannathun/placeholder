import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useTasks = () => {
  const { tasks, setTasks } = useContext(StudyContext);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: crypto.randomUUID() }]);
  };

  const updateTaskStatus = (taskId, status) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status } : t));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  return { tasks, addTask, updateTaskStatus, deleteTask };
};
