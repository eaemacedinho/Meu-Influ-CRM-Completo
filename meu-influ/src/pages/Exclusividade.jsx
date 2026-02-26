import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const APPLICATIONS = [
  { name: 'Fernanda Lima', handle: '@ferlima', niche: 'Moda', followers: '450k', engagement: '5.2%', city: 'SP', status: 'Revisão', date: '25/02', gradient: '#F13596,#8B5CF6' },
  { name: 'Bruno Costa', handle: '@bcosta.fit', niche: 'Fitness', followers: '180k', engagement: '8.1%', city: 'RJ', status: 'Aprovada', date: '24/02', gradient: '#0033FF,#3B82F6' },
  { name: 'Camila Rocha', handle: '@camilabeauty', niche: 'Beleza', followers: '920k', engagement: '4.5%', city: 'MG', status: 'Em análise', date: '23/02', gradient: '#FF6B2B,#F13596' },
  { name: 'Diego Santos', handle: '@diegogames', niche: 'Games', followers: '75k', engagement: '9.3%', city: 'SC', status: 'Revisão', date: '22/02', gradient: '#8B5CF6,#3B82F6' },
  { name: 'Larissa Melo', handle: '@larissa.viaja', niche: 'Viagem', followers: '230k', engagement: '6.7%', city: 'BA', status: 'Aprovada', date: '22/02', gradient: '#00C26A,#0033FF' },
];

export default function Exclusividade({ onNavigate }) {
  const [tab, setTab] = useState(0);

  return (
    <AppLayout activeId="exclusividade" onNavigate={onNavigate}>
      <Topbar
        title="Exclusividade"
        subtitle="Gestão de aplicações de recrutamento"
        actions={
          <a
            href="/recrutamento"
            target="_blank"
            className="btn btn-ghost"
          >
            🔗 Ver landing pública
          </a>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Novas aplicações', value: '12', color: 'var(--brand)', icon: '📥' },
            { label: 'Em análise', value: '5', color: 'var(--yellow)', icon: '🔍' },
            { label: 'Aprovadas (mês)', value: '8', color: 'var(--green)', icon: '✅' },
            { label: 'Total no funil', value: '34', color: 'var(--orange)', icon: '📊' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: 24, color: s.color }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="tabs">
          {['Todas', 'Em revisão (5)', 'Aprovadas', 'Recusadas'].map((t, i) => (
            <div key={t} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</div>
          ))}
        </div>

        <div className="table-wrap">
          <div className="table-head" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 80px 100px 80px' }}>
            <div>Creator</div>
            <div>Nicho</div>
            <div>Seguidores</div>
            <div>Eng.</div>
            <div>Cidade</div>
            <div>Status</div>
            <div>Ação</div>
          </div>
          {APPLICATIONS.map((a, i) => (
            <div key={i} className="table-row" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 80px 100px 80px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="avatar avatar-md" style={{ background: `linear-gradient(135deg, ${a.gradient})` }}>
                  {a.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{a.handle}</div>
                </div>
              </div>
              <div>
                <span className="tag tag-brand">{a.niche}</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{a.followers}</div>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13, color: 'var(--brand)' }}>
                {a.engagement}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{a.city}</div>
              <div>
                <span className={`tag ${a.status === 'Aprovada' ? 'tag-green' : a.status === 'Revisão' ? 'tag-yellow' : 'tag-brand'}`}>
                  {a.status}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn btn-primary btn-sm">✓</button>
                <button className="btn btn-ghost btn-sm">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
