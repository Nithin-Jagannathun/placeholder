import React, { useState } from 'react';
import { generateSummary, generateQuestions } from '../services/aiService';
import { LoadingTip } from '../components/TipBase';
import { toast } from 'react-toastify';

export const AITools = () => {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAction = async (actionFn) => {
    if (!topic.trim()) {
      toast.error('The Sage requires a topic to ponder!');
      return;
    }
    setLoading(true);
    setResult('');
    try {
      const data = await actionFn(topic);
      setResult(data);
    } catch (error) {
      toast.error(error.message || 'The Sage is currently out of mana (API Failed).');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--color-primary)', textShadow: '2px 2px 0 var(--color-black)' }}>AI Sage</h2>
      
      <div className="rpg-window" style={{ marginBottom: '2rem' }}>
        <p style={{ marginBottom: '1rem' }}>"Greetings traveler. Tell me what subject troubles your mind, and I shall grant you knowledge."</p>
        <input 
          type="text" 
          className="rpg-input" 
          placeholder="Enter a topic... e.g. Data Structures" 
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{ marginBottom: '1rem' }}
        />
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="rpg-btn" onClick={() => handleAction(generateSummary)}>Request Summary Scroll</button>
          <button className="rpg-btn" onClick={() => handleAction(generateQuestions)}>Summon Practice Questions</button>
        </div>
      </div>

      {loading ? (
        <LoadingTip />
      ) : result && (
        <div className="rpg-window" style={{ borderColor: 'var(--color-primary)' }}>
          <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Sage's Wisdom</h3>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {result}
          </div>
        </div>
      )}
    </div>
  );
};
