import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Legend, Bar } from 'recharts';

export const ProgressChart = ({ completionPercentage, totalTasks, completedTasks, pendingTasks }) => {
  const pieData = [
    { name: 'Completed', value: completedTasks },
    { name: 'Pending', value: pendingTasks }
  ];
  const COLORS = ['var(--color-primary)', 'var(--color-accent)'];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
      <div className="rpg-window">
        <h3 style={{ textAlign: 'center', color: 'var(--color-primary)' }}>Quest Completion</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="var(--color-black)"
                strokeWidth={2}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'var(--color-secondary)', borderColor: 'var(--color-white)', borderRadius: '0', fontFamily: 'var(--font-body)' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', fontFamily: 'var(--font-pixel)' }}>{completionPercentage}% complete</p>
      </div>
      
      <div className="rpg-window">
        <h3 style={{ textAlign: 'center', color: 'var(--color-primary)' }}>Overview Bar</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ name: 'Tasks', Total: totalTasks, Completed: completedTasks, Pending: pendingTasks }]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="var(--color-white)" />
              <YAxis stroke="var(--color-white)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--color-secondary)', borderColor: 'var(--color-white)' }} cursor={{ fill: 'transparent' }} />
              <Legend />
              <Bar dataKey="Total" fill="#8884d8" />
              <Bar dataKey="Completed" fill="var(--color-primary)" stroke="var(--color-black)" strokeWidth={2} />
              <Bar dataKey="Pending" fill="var(--color-accent)" stroke="var(--color-black)" strokeWidth={2} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
