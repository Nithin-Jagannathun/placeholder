import React, { createContext, useState, useEffect } from 'react';

export const StudyContext = createContext();

const loadState = (key, initialValue) => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  } catch (error) {
    console.error(`Error loading state ${key} from localStorage`, error);
    return initialValue;
  }
};

export const StudyProvider = ({ children }) => {
  const [subjects, setSubjects] = useState(() => loadState('studyquest_subjects', []));
  const [topics, setTopics] = useState(() => loadState('studyquest_topics', []));
  const [tasks, setTasks] = useState(() => loadState('studyquest_tasks', []));

  useEffect(() => {
    window.localStorage.setItem('studyquest_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    window.localStorage.setItem('studyquest_topics', JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    window.localStorage.setItem('studyquest_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const value = {
    subjects,
    setSubjects,
    topics,
    setTopics,
    tasks,
    setTasks,
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
};
