import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const PROPOSALS = [
  { id: 'PR-041', brand: 'Loreal Paris', value: 'R$12.000', creators: 6, status: 'Aguardando', date: '25/02', color: 'var(--yellow)' },
  { id: 'PR-040', brand: 'Samsung Brasil', value: 'R$24.000', creators: 8, status: 'Em revisão', date: '23/02', color: 'var(--brand)' },
  { id: 'PR-039', brand: 'Nike Brasil', value: 'R$48.000', creators: 20, status: 'Aprovada', date: '20/02', color: 'var(--green)' },
  { id: 'PR-038', brand: 'Ambev', value: 'R$18.500', creators: 10, status: 'Aprovada', date: '18/02', color: 'var(--green)' },
  { id: 'PR-037', brand: 'iFood', value: 'R$22.000', creators: 12, status: 'Enviada', date: '15/02', color: 'var(--brand)' },
  { id: 'PR-036', brand: 'Riachuelo', value: 'R$9.800', creators: 5, status: 'Recusada', date: '10/02', color: '#EF4444' },
];

const STATUS_TAG = {
  'Aguardando': 'tag-yellow',
  'Em revisão': 'tag-brand',
  'Aprovada': 'tag-green',
  'Enviada': 'tag-brand',
  'Recusada': 'tag-gray',
};

export default function Propostas({ onNavigate }) {
  const [tab, setTab] = useState(0);

  return (
    <AppLayout activeId="propostas" onNavigate={onNavigate}>
      <Topbar
        title="Propostas"
        subtitle="11 propostas abertas"
        actions={
          <button className="btn btn-primary">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Nova Proposta
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        <div className="tabs">
          {['Todas', 'Abertas', 'Aprovadas', 'Histórico'].map((t, i) => (
            <div key={t} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</div>
          ))}
        </div>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total aberto', value: 'R$106k', icon: '💰', color: 'var(--brand)' },
            { label: 'Aguardando resposta', value: '4', icon: '⏳', color: 'var(--yellow)' },
            { label: 'Aprovadas (mês)', value: '7', icon: '✅', color: 'var(--green)' },
            { label: 'Taxa de conversão', value: '64%', icon: '📈', color: 'var(--orange)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 16 }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
              <div style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900, fontSize: 22,
                color: s.color, letterSpacing: '-0.02em',
                marginBottom: 3,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="table-wrap">
          <div className="table-head" style={{ gridTemplateColumns: '80px 1.5fr 1fr 80px 80px 100px 40px' }}>
            <div>ID</div>
            <div>Marca</div>
            <div>Valor</div>
            <div>Creators</div>
            <div>Data</div>
            <div>Status</div>
            <div/>
          </div>
          {PROPOSALS.map((p, i) => (
            <div key={i} className="table-row" style={{ gridTemplateColumns: '80px 1.5fr 1fr 80px 80px 100px 40px' }}>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 12, color: 'var(--brand)' }}>
                #{p.id}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'var(--brand-pale)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14,
                }}>
                  🏢
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{p.brand}</div>
                </div>
              </div>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
                {p.value}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>{p.creators} ✦</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{p.date}</div>
              <div>
                <span className={`tag ${STATUS_TAG[p.status]}`}>{p.status}</span>
              </div>
              <div>
                <button className="btn btn-ghost btn-sm" style={{ padding: '0 8px' }}>···</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
