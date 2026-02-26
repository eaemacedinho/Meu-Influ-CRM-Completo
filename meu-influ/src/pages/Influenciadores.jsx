import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const INFLUENCERS = [
  { name: 'Maria Fernanda', handle: '@maferfashion', niche: 'Moda', nicheColor: 'var(--pink)', followers: '2.4M', followersBar: 85, engagement: '4.8%', status: 'Ativo', gradient: '#F13596,#8B5CF6' },
  { name: 'Rodrigo Fitness', handle: '@rodrigo.fit', niche: 'Fitness', nicheColor: 'var(--brand)', followers: '890k', followersBar: 58, engagement: '7.2%', status: 'Ativo', gradient: '#0033FF,#3B82F6' },
  { name: 'Julia Vieira', handle: '@juliav.beauty', niche: 'Beleza', nicheColor: 'var(--pink)', followers: '1.1M', followersBar: 72, engagement: '5.9%', status: 'Em campanha', gradient: '#FF6B2B,#F13596' },
  { name: 'Pedro Tech', handle: '@ptech.br', niche: 'Tech', nicheColor: '#8B5CF6', followers: '430k', followersBar: 38, engagement: '6.1%', status: 'Ativo', gradient: '#8B5CF6,#3B82F6' },
  { name: 'Ana Lifestyle', handle: '@analife', niche: 'Lifestyle', nicheColor: 'var(--brand)', followers: '3.2M', followersBar: 95, engagement: '3.4%', status: 'Em campanha', gradient: '#0033FF,#FF6B2B' },
  { name: 'Carlos Viagem', handle: '@carlosviaja', niche: 'Viagem', nicheColor: 'var(--green)', followers: '620k', followersBar: 45, engagement: '5.5%', status: 'Ativo', gradient: '#00C26A,#0033FF' },
];

const FILTERS = ['Todos', 'Moda', 'Beleza', 'Fitness', 'Lifestyle', 'Tech', 'Viagem'];

export default function Influenciadores({ onNavigate }) {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState('Todos');

  const filtered = filter === 'Todos' ? INFLUENCERS : INFLUENCERS.filter(i => i.niche === filter);

  return (
    <AppLayout activeId="influenciadores" onNavigate={onNavigate}>
      <Topbar
        title="Influenciadores"
        subtitle={`${INFLUENCERS.length} talentos cadastrados`}
        actions={
          <button className="btn btn-primary">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Adicionar
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        <div className="tabs">
          {['Influenciadores', 'Novos (12)', 'Onboarding'].map((t, i) => (
            <div key={t} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <svg style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', opacity: 0.35 }} width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="5.5" cy="5.5" r="4" stroke="var(--text)" strokeWidth="1.4"/>
              <path d="M9 9l2.5 2.5" stroke="var(--text)" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <input
              placeholder="Buscar influenciador..."
              style={{
                padding: '8px 12px 8px 32px',
                background: 'var(--white)',
                border: '1.5px solid var(--border)',
                borderRadius: 9,
                fontSize: 13,
                color: 'var(--text)',
                width: 240,
              }}
            />
          </div>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="btn btn-sm"
              style={{
                background: filter === f ? 'var(--brand)' : 'var(--white)',
                color: filter === f ? 'white' : 'var(--text2)',
                border: filter === f ? 'none' : '1.5px solid var(--border)',
                borderRadius: 100,
                fontWeight: 600,
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="table-wrap">
          <div className="table-head" style={{ gridTemplateColumns: '2fr 1fr 1.2fr 1fr 90px 80px' }}>
            <div>Influenciador</div>
            <div>Nicho</div>
            <div>Seguidores</div>
            <div>Eng.</div>
            <div>Campanhas</div>
            <div>Status</div>
          </div>
          {filtered.map((inf, i) => (
            <div key={i} className="table-row" style={{ gridTemplateColumns: '2fr 1fr 1.2fr 1fr 90px 80px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="avatar avatar-md" style={{ background: `linear-gradient(135deg, ${inf.gradient})` }}>
                  {inf.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{inf.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{inf.handle}</div>
                </div>
              </div>
              <div>
                <span className="tag" style={{
                  background: inf.nicheColor === 'var(--brand)' ? 'var(--brand-pale)' :
                    inf.nicheColor === 'var(--pink)' ? 'var(--pink-dim)' :
                    inf.nicheColor === 'var(--green)' ? 'var(--green-dim)' : 'rgba(139,92,246,0.1)',
                  color: inf.nicheColor,
                }}>
                  {inf.niche}
                </span>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{inf.followers}</div>
                <div className="bar-bg">
                  <div className="bar-fill" style={{ width: `${inf.followersBar}%` }}/>
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand)', fontFamily: "'Nunito', sans-serif" }}>
                {inf.engagement}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>
                {inf.status === 'Em campanha' ? '2 ativas' : '—'}
              </div>
              <div>
                <span className={`tag ${inf.status === 'Ativo' ? 'tag-green' : 'tag-orange'}`}>
                  {inf.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
