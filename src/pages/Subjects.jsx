import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSubjects } from '../hooks/useSubjects';
import { SubjectCard } from '../components/SharedComponents';
import { toast } from 'react-toastify';

const schema = yup.object({
  name: yup.string().required('Subject name is required').max(30),
  description: yup.string().required('Description is required').max(100),
  color: yup.string().required()
}).required();

export const Subjects = () => {
  const { subjects, addSubject } = useSubjects();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { color: '#ffffff' }
  });

  const onSubmit = (data) => {
    addSubject(data);
    toast.success('Subject unlocked!');
    reset();
  };

  return (
    <div>
      <h2 style={{ color: 'var(--color-primary)', textShadow: '2px 2px 0 var(--color-black)' }}>Grimoire of Subjects</h2>
      
      <div className="rpg-window" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Create New Subject</h3>
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <label>Name:</label>
            <input {...register('name')} className="rpg-input" placeholder="e.g. Dark Arts of React" />
            <span style={{ color: 'var(--color-accent)', fontSize: '0.7rem' }}>{errors.name?.message}</span>
          </div>
          <div>
            <label>Theme Color:</label>
            <input type="color" {...register('color')} className="rpg-input" style={{ padding: '0', height: '42px', cursor: 'pointer' }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label>Description:</label>
            <textarea {...register('description')} className="rpg-input" rows="2" placeholder="What secrets does this tome hold?"></textarea>
            <span style={{ color: 'var(--color-accent)', fontSize: '0.7rem' }}>{errors.description?.message}</span>
          </div>
          <button type="submit" className="rpg-btn" style={{ gridColumn: '1 / -1', alignSelf: 'center', width: 'fit-content' }}>Scribe Subject</button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {subjects.length === 0 ? <p>No subjects scribed yet.</p> : subjects.map(sub => (
          <SubjectCard key={sub.id} subject={sub} />
        ))}
      </div>
    </div>
  );
};
