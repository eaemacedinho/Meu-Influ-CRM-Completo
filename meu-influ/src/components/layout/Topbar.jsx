import React from 'react';

export default function Topbar({ title, subtitle, actions }) {
  return (
    <header style={{
      height: 'var(--topbar-h)',
      background: 'var(--white)',
      borderBottom: '1.5px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      flexShrink: 0,
      boxShadow: '0 1px 0 var(--border)',
    }}>
      <div>
        <div style={{
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 800,
          fontSize: 17,
          color: 'var(--text)',
          letterSpacing: '-0.02em',
        }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 1 }}>
            {subtitle}
          </div>
        )}
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Density toggle */}
        <div style={{
          display: 'flex',
          background: 'var(--surface2)',
          borderRadius: 8,
          padding: 3,
          gap: 2,
          border: '1px solid var(--border)',
        }}>
          {['Espaçoso', 'Equilibrado', 'Denso'].map((d, i) => (
            <div key={d} style={{
              padding: '3px 9px',
              borderRadius: 5,
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              background: i === 1 ? 'var(--white)' : 'transparent',
              color: i === 1 ? 'var(--text)' : 'var(--text3)',
              boxShadow: i === 1 ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s',
            }}>
              {d}
            </div>
          ))}
        </div>

        {/* User greeting */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '4px 12px 4px 6px',
          borderRadius: 100,
          border: '1px solid var(--border)',
          background: 'var(--surface2)',
          cursor: 'pointer',
        }}>
          <div style={{
            width: 26, height: 26,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--brand), #6B8AFF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 800, color: 'white',
            fontFamily: "'Nunito', sans-serif",
          }}>
            LA
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)' }}>
            lara@meuinflu.com.br
          </span>
        </div>

        {/* Actions */}
        {actions}
      </div>
    </header>
  );
}
