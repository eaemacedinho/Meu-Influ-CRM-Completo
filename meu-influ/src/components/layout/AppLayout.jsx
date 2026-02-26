import React from 'react';
import Sidebar from './Sidebar';

export default function AppLayout({ children, activeId, onNavigate }) {
  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      overflow: 'hidden',
      background: 'var(--bg)',
    }}>
      <Sidebar activeId={activeId} onNavigate={onNavigate} />
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        minWidth: 0,
      }}>
        {children}
      </main>
    </div>
  );
}
