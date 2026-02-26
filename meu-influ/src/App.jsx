import React, { useState } from 'react';
import './styles/globals.css';
import Dashboard from './pages/Dashboard';
import Campanhas from './pages/Campanhas';
import Influenciadores from './pages/Influenciadores';
import Inbox from './pages/Inbox';
import Contratos from './pages/Contratos';
import Propostas from './pages/Propostas';
import Exclusividade from './pages/Exclusividade';
import Engajamento from './pages/Engajamento';

function ComingSoon({ title, activeId, onNavigate }) {
  const AppLayout = require('./components/layout/AppLayout').default;
  const Topbar = require('./components/layout/Topbar').default;
  return (
    <AppLayout activeId={activeId} onNavigate={onNavigate}>
      <Topbar title={title} subtitle="Em breve"/>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 12,
      }}>
        <div style={{ fontSize: 48 }}>🐑</div>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 22, color: 'var(--brand)' }}>
          {title}
        </div>
        <div style={{ color: 'var(--text3)', fontSize: 14 }}>Em desenvolvimento</div>
        <button className="btn btn-primary" onClick={() => onNavigate('dashboard')}>
          Voltar ao Dashboard
        </button>
      </div>
    </AppLayout>
  );
}

export default function App() {
  const [page, setPage] = useState('dashboard');

  const navigate = (id) => setPage(id);

  const pages = {
    dashboard: <Dashboard onNavigate={navigate}/>,
    campanhas: <Campanhas onNavigate={navigate}/>,
    influenciadores: <Influenciadores onNavigate={navigate}/>,
    inbox: <Inbox onNavigate={navigate}/>,
    contratos: <Contratos onNavigate={navigate}/>,
    propostas: <Propostas onNavigate={navigate}/>,
    exclusividade: <Exclusividade onNavigate={navigate}/>,
    engajamento: <Engajamento onNavigate={navigate}/>,
  };

  const comingSoon = ['decks', 'traducoes', 'transcricoes', 'usuarios'];

  if (comingSoon.includes(page)) {
    const titles = {
      decks: 'Decks',
      traducoes: 'Traduções',
      transcricoes: 'Transcrições',
      usuarios: 'Usuários',
    };
    return <ComingSoon title={titles[page]} activeId={page} onNavigate={navigate}/>;
  }

  return pages[page] || pages.dashboard;
}
