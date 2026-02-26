import React from 'react';

const NAV_ITEMS = [
  {
    group: 'Operação',
    items: [
      { id: 'dashboard', label: 'Dashboard', path: '/', icon: 'grid' },
      { id: 'inbox', label: 'Inbox WhatsApp', path: '/inbox', icon: 'chat', badge: 7 },
      { id: 'influenciadores', label: 'Influenciadores', path: '/influenciadores', icon: 'users' },
      { id: 'exclusividade', label: 'Exclusividade', path: '/exclusividade', icon: 'shield' },
      { id: 'campanhas', label: 'Campanhas', path: '/campanhas', icon: 'chart' },
      { id: 'propostas', label: 'Propostas', path: '/propostas', icon: 'doc' },
      { id: 'contratos', label: 'Contratos', path: '/contratos', icon: 'file' },
      { id: 'decks', label: 'Decks', path: '/decks', icon: 'slides' },
    ],
  },
  {
    group: 'Ferramentas',
    items: [
      { id: 'engajamento', label: 'Engajamento', path: '/engajamento-instagram', icon: 'heart' },
      { id: 'traducoes', label: 'Traduções', path: '/traducoes', icon: 'translate' },
      { id: 'transcricoes', label: 'Transcrições', path: '/transcricoes', icon: 'mic' },
    ],
  },
  {
    group: 'Admin',
    items: [
      { id: 'usuarios', label: 'Usuários', path: '/admin/usuarios', icon: 'team' },
    ],
  },
];

const ICONS = {
  grid: (
    <svg viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor"/>
      <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".5"/>
      <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".5"/>
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor"/>
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M13 2H3a1 1 0 00-1 1v8a1 1 0 001 1h2l3 2 3-2h2a1 1 0 001-1V3a1 1 0 00-1-1z" fill="currentColor"/>
    </svg>
  ),
  users: (
    <svg viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5" r="3" fill="currentColor"/>
      <path d="M2 13c0-3.3 2.7-5 6-5s6 1.7 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M8 1L2 4v4c0 4 2.5 7.5 6 8.5 3.5-1 6-4.5 6-8.5V4L8 1z" fill="currentColor"/>
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 16 16" fill="none">
      <rect x="1" y="3" width="3" height="10" rx="1" fill="currentColor"/>
      <rect x="6" y="6" width="3" height="7" rx="1" fill="currentColor" opacity=".7"/>
      <rect x="11" y="1" width="3" height="12" rx="1" fill="currentColor" opacity=".5"/>
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 16 16" fill="none">
      <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 8h6M5 5h4M5 11h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  file: (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M4 2h8l3 3v9a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1z" fill="currentColor" opacity=".8"/>
      <path d="M9 2v3h3" stroke="white" strokeWidth="1.2"/>
    </svg>
  ),
  slides: (
    <svg viewBox="0 0 16 16" fill="none">
      <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 7h6M5 10h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M8 13C5 10.5 2 8 2 5.5A3 3 0 018 3.5 3 3 0 0114 5.5C14 8 11 10.5 8 13z" fill="currentColor"/>
    </svg>
  ),
  translate: (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M3 4h10M3 8h7M3 12h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  mic: (
    <svg viewBox="0 0 16 16" fill="none">
      <rect x="5" y="1" width="6" height="8" rx="3" fill="currentColor"/>
      <path d="M2 8c0 3.3 2.7 5 6 5s6-1.7 6-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M8 13v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  team: (
    <svg viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="4.5" r="2" fill="currentColor"/>
      <circle cx="3" cy="11.5" r="2" fill="currentColor" opacity=".5"/>
      <circle cx="13" cy="11.5" r="2" fill="currentColor" opacity=".5"/>
      <path d="M8 6.5v2M6 9l-2.5 1.5M10 9l2.5 1.5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
};

export default function Sidebar({ activeId, onNavigate }) {
  return (
    <aside style={{
      width: 'var(--sidebar-w)',
      background: 'var(--brand)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Blob decorations */}
      <div style={{
        position: 'absolute', top: -60, right: -60,
        width: 200, height: 200,
        background: 'rgba(255,255,255,0.07)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', bottom: 60, left: -40,
        width: 140, height: 140,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }}/>

      {/* Logo */}
      <div style={{
        padding: '20px 18px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        position: 'relative',
      }}>
        <div style={{
          width: 36, height: 36,
          background: 'white',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          flexShrink: 0,
        }}>
          🐑
        </div>
        <div>
          <div style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: 16,
            color: 'white',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            meu influ
          </div>
          <div style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.55)',
          }}>
            Creative Agency
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{
        flex: 1,
        overflowY: 'auto',
        padding: '12px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        scrollbarWidth: 'none',
      }}>
        {NAV_ITEMS.map(({ group, items }) => (
          <div key={group}>
            <div style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
              padding: '8px 10px 4px',
              marginTop: 4,
            }}>
              {group}
            </div>
            {items.map(item => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate?.(item.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '9px 10px',
                    borderRadius: 9,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    background: isActive ? 'white' : 'transparent',
                    color: isActive ? 'var(--brand)' : 'rgba(255,255,255,0.7)',
                    fontSize: 13,
                    fontWeight: isActive ? 700 : 500,
                    border: 'none',
                    textAlign: 'left',
                    position: 'relative',
                    fontFamily: "'Nunito Sans', sans-serif",
                  }}
                >
                  <span style={{ width: 16, height: 16, flexShrink: 0, opacity: isActive ? 1 : 0.8 }}>
                    {ICONS[item.icon]}
                  </span>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      background: '#FF3DA6',
                      color: 'white',
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: 10,
                      fontFamily: "'Nunito', sans-serif",
                    }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{
        padding: '10px 8px',
        borderTop: '1px solid rgba(255,255,255,0.12)',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 10px',
          borderRadius: 9,
          cursor: 'pointer',
        }}>
          <div style={{
            width: 30, height: 30,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: 'white',
            fontFamily: "'Nunito', sans-serif",
            flexShrink: 0,
          }}>
            LA
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Lara Azevedo
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
