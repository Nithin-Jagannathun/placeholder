import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { TipCorner } from './TipBase';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const Layout = () => {
  return (
    <div className="app-container">
      <header className="rpg-window" style={{ margin: '1rem', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: 'var(--color-primary)', margin: 0, textShadow: '2px 2px 0 var(--color-black)' }}>StudyQuest</h1>
        <nav>
          <ul style={{ display: 'flex', gap: '1rem' }}>
            <li><NavLink className="rpg-btn" to="/dashboard" style={({ isActive }) => ({ background: isActive ? 'var(--color-secondary)' : '' })}>Dashboard</NavLink></li>
            <li><NavLink className="rpg-btn" to="/subjects" style={({ isActive }) => ({ background: isActive ? 'var(--color-secondary)' : '' })}>Subjects</NavLink></li>
            <li><NavLink className="rpg-btn" to="/tasks" style={({ isActive }) => ({ background: isActive ? 'var(--color-secondary)' : '' })}>Quests</NavLink></li>
            <li><NavLink className="rpg-btn" to="/revision" style={({ isActive }) => ({ background: isActive ? 'var(--color-secondary)' : '' })}>Revision</NavLink></li>
            <li><NavLink className="rpg-btn" to="/ai-tools" style={({ isActive }) => ({ background: isActive ? 'var(--color-secondary)' : '' })}>AI Sage</NavLink></li>
          </ul>
        </nav>
      </header>
      
      <main className="main-content">
        <Outlet />
      </main>

      <TipCorner />
      
      <ToastContainer 
        position="top-right" 
        theme="dark" 
        toastClassName={() => "rpg-window"} 
        style={{ marginTop: '1rem', fontSize: '0.8rem', fontFamily: 'var(--font-body)' }} 
      />
    </div>
  );
};
