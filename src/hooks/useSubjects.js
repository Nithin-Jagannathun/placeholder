import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useSubjects = () => {
  const { subjects, setSubjects, topics, setTopics } = useContext(StudyContext);

  const addSubject = (subject) => {
    setSubjects([...subjects, { ...subject, id: crypto.randomUUID() }]);
  };

  const addTopic = (topic) => {
    setTopics([...topics, { ...topic, id: crypto.randomUUID() }]);
  };

  const updateTopicStatus = (topicId, status) => {
    setTopics(topics.map(t => t.id === topicId ? { ...t, status } : t));
  };

  return { subjects, topics, addSubject, addTopic, updateTopicStatus };
};
