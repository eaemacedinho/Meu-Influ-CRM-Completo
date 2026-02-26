import React from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const STATS = [
  { label: 'Jobs em andamento', value: '24', delta: '+3 hoje', color: 'var(--brand)', dim: 'var(--brand-pale)', icon: '📈' },
  { label: 'Msgs no Inbox', value: '18', delta: '7 novos', color: 'var(--pink)', dim: 'var(--pink-dim)', icon: '💬' },
  { label: 'Influenciadores ativos', value: '147', delta: null, color: '#8B5CF6', dim: 'rgba(139,92,246,0.1)', icon: '⭐' },
  { label: 'Propostas abertas', value: '11', delta: 'R$42k', color: 'var(--orange)', dim: 'var(--orange-dim)', icon: '📋' },
];

const ACTIVITY = [
  { text: 'Campanha Vivo Verão moveu para Em produção', time: 'há 12 min', color: 'var(--brand)' },
  { text: '@mariafashion enviou nova mensagem no Inbox', time: 'há 28 min', color: 'var(--pink)' },
  { text: 'Proposta #PR-041 enviada para aprovação — Loreal', time: 'há 1h', color: '#8B5CF6' },
  { text: 'Contrato assinado — Campanha Ambev Q1', time: 'há 2h', color: 'var(--orange)' },
  { text: '3 novos creators aplicaram pela landing de recrutamento', time: 'hoje, 09:14', color: 'var(--green)' },
];

const PIPELINE = [
  { name: 'Nike — Verão 2026', status: 'Em produção', value: 'R$18k', color: 'var(--brand)' },
  { name: 'Loreal Paris', status: 'Proposta enviada', value: 'R$12k', color: 'var(--pink)' },
  { name: 'Samsung Brasil', status: 'Em negociação', value: 'R$24k', color: 'var(--orange)' },
  { name: 'Ambev Q1', status: 'Contrato assinado', value: 'R$8k', color: '#8B5CF6' },
];

export default function Dashboard({ onNavigate }) {
  return (
    <AppLayout activeId="dashboard" onNavigate={onNavigate}>
      <Topbar
        title="Dashboard"
        subtitle="Quarta, 26 fev 2026"
        actions={
          <button className="btn btn-primary" onClick={() => onNavigate('campanhas')}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Nova Campanha
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {STATS.map(s => (
            <div key={s.label} className="card" style={{ padding: 18, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: s.color, borderRadius: '14px 14px 0 0',
              }}/>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: s.dim,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, marginBottom: 12,
              }}>
                {s.icon}
              </div>
              {s.delta && (
                <div style={{
                  position: 'absolute', top: 18, right: 18,
                  fontSize: 11, fontWeight: 600,
                  color: s.color, background: s.dim,
                  padding: '2px 8px', borderRadius: 100,
                  fontFamily: "'Nunito', sans-serif",
                }}>
                  {s.delta}
                </div>
              )}
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: '-0.03em',
                color: s.color,
                lineHeight: 1,
                marginBottom: 4,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick access */}
        <div style={{ marginBottom: 24 }}>
          <div className="section-header">
            <span className="section-title">Acesso rápido</span>
            <div className="section-line"/>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { icon: '💬', title: 'Inbox WhatsApp', desc: '7 conversas não lidas aguardando triagem', id: 'inbox', color: 'var(--pink-dim)' },
              { icon: '📊', title: 'Campanhas', desc: '3 jobs aguardando aprovação esta semana', id: 'campanhas', color: 'var(--brand-pale)' },
              { icon: '⭐', title: 'Influenciadores', desc: '12 aplicações novas para revisar', id: 'influenciadores', color: 'rgba(139,92,246,0.1)' },
            ].map(q => (
              <div
                key={q.id}
                className="card"
                style={{ padding: 16, cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 12 }}
                onClick={() => onNavigate(q.id)}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: 11,
                  background: q.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, flexShrink: 0,
                }}>
                  {q.icon}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3, fontFamily: "'Nunito', sans-serif" }}>
                    {q.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', lineHeight: 1.4 }}>{q.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20 }}>
          {/* Activity */}
          <div>
            <div className="section-header">
              <span className="section-title">Atividade recente</span>
              <div className="section-line"/>
            </div>
            <div className="card" style={{ overflow: 'hidden' }}>
              {ACTIVITY.map((a, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, padding: '12px 16px',
                  borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none',
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: a.color, flexShrink: 0, marginTop: 5,
                  }}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.4 }}>{a.text}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline */}
          <div>
            <div className="section-header">
              <span className="section-title">Pipeline ativo</span>
              <div className="section-line"/>
            </div>
            <div className="card" style={{ overflow: 'hidden' }}>
              {PIPELINE.map((p, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '12px 16px',
                  borderBottom: i < PIPELINE.length - 1 ? '1px solid var(--border)' : 'none',
                  cursor: 'pointer',
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{p.status}</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: p.color, fontFamily: "'Nunito', sans-serif" }}>
                    {p.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
