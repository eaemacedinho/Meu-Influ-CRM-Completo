import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const PROFILES = [
  {
    name: 'Maria Fernanda', handle: '@maferfashion', gradient: '#F13596,#8B5CF6',
    followers: '2.4M', engagement: '4.8%', reach: '980k', impressions: '3.2M',
    bars: [60, 75, 55, 80, 70, 85, 65, 78, 82, 70, 88, 72],
  },
  {
    name: 'Rodrigo Fitness', handle: '@rodrigo.fit', gradient: '#0033FF,#3B82F6',
    followers: '890k', engagement: '7.2%', reach: '420k', impressions: '1.4M',
    bars: [70, 85, 90, 65, 88, 92, 75, 80, 85, 90, 78, 95],
  },
  {
    name: 'Julia Vieira', handle: '@juliav.beauty', gradient: '#FF6B2B,#F13596',
    followers: '1.1M', engagement: '5.9%', reach: '570k', impressions: '2.1M',
    bars: [65, 72, 80, 68, 75, 82, 70, 78, 72, 80, 75, 83],
  },
  {
    name: 'Pedro Tech', handle: '@ptech.br', gradient: '#8B5CF6,#3B82F6',
    followers: '430k', engagement: '6.1%', reach: '210k', impressions: '680k',
    bars: [80, 75, 85, 70, 90, 82, 76, 88, 84, 78, 92, 80],
  },
];

function MiniChart({ bars, color }) {
  const max = Math.max(...bars);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 50 }}>
      {bars.map((b, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(b / max) * 100}%`,
          background: color || 'var(--brand)',
          borderRadius: '2px 2px 0 0',
          opacity: 0.7,
          minHeight: 4,
        }}/>
      ))}
    </div>
  );
}

export default function Engajamento({ onNavigate }) {
  const [search, setSearch] = useState('');

  return (
    <AppLayout activeId="engajamento" onNavigate={onNavigate}>
      <Topbar
        title="Análise de Engajamento"
        subtitle="Instagram — Diagnóstico de performance"
        actions={
          <button className="btn btn-primary">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Analisar novo perfil
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        {/* Search */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
            <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', opacity: 0.35 }} width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="var(--text)" strokeWidth="1.4"/>
              <path d="M9.5 9.5l3 3" stroke="var(--text)" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Ex: @mariafashion ou URL do perfil..."
              style={{
                width: '100%',
                paddingLeft: 36, paddingRight: 16,
                height: 42,
                background: 'var(--white)',
                border: '1.5px solid var(--border)',
                borderRadius: 100,
                fontSize: 13,
              }}
            />
          </div>
          <button className="btn btn-primary">Analisar</button>
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {PROFILES.map((p, i) => (
            <div key={i} className="card" style={{ padding: 20 }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${p.gradient})` }}>
                  {p.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{p.handle}</div>
                </div>
                <span className="tag tag-brand">Instagram</span>
              </div>

              {/* Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 14 }}>
                {[
                  { label: 'Seguidores', value: p.followers, color: 'var(--text)' },
                  { label: 'Engajamento', value: p.engagement, color: 'var(--brand)' },
                  { label: 'Alcance', value: p.reach, color: 'var(--green)' },
                  { label: 'Impressões', value: p.impressions, color: 'var(--orange)' },
                ].map(m => (
                  <div key={m.label} style={{ textAlign: 'center', padding: '10px 8px', background: 'var(--surface2)', borderRadius: 9 }}>
                    <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 16, color: m.color, letterSpacing: '-0.02em' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 6 }}>Evolução de engajamento (12 meses)</div>
                <MiniChart bars={p.bars} color={`linear-gradient(to top, var(--brand), #6B8AFF)`}/>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Ver relatório completo</button>
                <button className="btn btn-ghost btn-sm">📤</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
