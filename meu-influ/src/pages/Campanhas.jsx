import React from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const COLUMNS = [
  {
    id: 'lead', label: 'Lead', color: '#9CA3AF', count: 4,
    cards: [
      { title: 'Campanha verão Sephora', brand: 'Sephora Brasil', tag: 'Beleza', tagColor: 'var(--brand)', value: null, creators: 0 },
      { title: 'Review produto Samsung', brand: 'Samsung Brasil', tag: 'Tech', tagColor: '#8B5CF6', value: null, creators: 0 },
    ],
  },
  {
    id: 'negociacao', label: 'Em negociação', color: '#3B82F6', count: 6,
    cards: [
      { title: 'Ambev — Campanha Réveillon 2026', brand: 'Ambev', tag: 'Food', tagColor: 'var(--orange)', value: 'R$ 24k', creators: 12 },
      { title: 'Riachuelo Coleção Outono', brand: 'Riachuelo', tag: 'Moda', tagColor: 'var(--pink)', value: 'R$ 16k', creators: 8 },
    ],
  },
  {
    id: 'producao', label: 'Em produção', color: 'var(--brand)', count: 5,
    cards: [
      { title: 'Nike — Verão 2026 "Move More"', brand: 'Nike Brasil', tag: 'Esporte', tagColor: 'var(--brand)', value: 'R$ 48k', creators: 20, progress: 70 },
      { title: 'Loreal — Linha Elseve', brand: 'Loreal Paris', tag: 'Beleza', tagColor: '#8B5CF6', value: 'R$ 18k', creators: 6 },
    ],
  },
  {
    id: 'entregue', label: 'Entregue', color: 'var(--orange)', count: 3,
    cards: [
      { title: 'iFood Delivery Heroes', brand: 'iFood', tag: 'Food', tagColor: 'var(--orange)', value: 'R$ 22k', creators: 10 },
    ],
  },
  {
    id: 'fechado', label: 'Fechado', color: 'var(--green)', count: 8,
    cards: [
      { title: 'Vivo — Plano Família', brand: 'Vivo', tag: 'Telecom', tagColor: 'var(--green)', value: 'R$ 35k', creators: 15 },
      { title: 'Nubank Ultravioleta', brand: 'Nubank', tag: 'Finanças', tagColor: 'var(--brand)', value: 'R$ 28k', creators: 8 },
    ],
  },
];

function KanbanCard({ card }) {
  return (
    <div className="card" style={{ padding: 12, marginBottom: 8, cursor: 'pointer' }}>
      <div style={{ marginBottom: 7 }}>
        <span className="tag" style={{
          background: card.tagColor === 'var(--brand)' ? 'var(--brand-pale)' : `${card.tagColor}20`,
          color: card.tagColor,
          fontSize: 10,
        }}>
          {card.tag}
        </span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, lineHeight: 1.4, color: 'var(--text)' }}>
        {card.title}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8 }}>{card.brand}</div>

      {card.value && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text3)' }}>{card.creators} creators</span>
          <span style={{
            fontSize: 12, fontWeight: 700,
            color: 'var(--brand)',
            fontFamily: "'Nunito', sans-serif",
          }}>
            {card.value}
          </span>
        </div>
      )}

      {card.progress !== undefined && (
        <div style={{ marginTop: 6 }}>
          <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 3 }}>
            Progresso — {Math.round(card.progress * card.creators / 100)}/{card.creators} posts
          </div>
          <div className="bar-bg">
            <div className="bar-fill" style={{ width: `${card.progress}%` }}/>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Campanhas({ onNavigate }) {
  return (
    <AppLayout activeId="campanhas" onNavigate={onNavigate}>
      <Topbar
        title="Campanhas"
        subtitle="Pipeline de oportunidades"
        actions={
          <>
            <button className="btn btn-ghost btn-sm">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 3h10M3 6h6M5 9h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Filtros
            </button>
            <button className="btn btn-primary">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Nova Campanha
            </button>
          </>
        }
      />

      <div style={{ flex: 1, overflowX: 'auto', padding: 24 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 220px)',
          gap: 10,
          minWidth: 'fit-content',
        }}>
          {COLUMNS.map(col => (
            <div key={col.id} style={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: 12,
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: col.color, flexShrink: 0 }}/>
                <div style={{ fontSize: 12, fontWeight: 700, flex: 1, fontFamily: "'Nunito', sans-serif" }}>
                  {col.label}
                </div>
                <div style={{
                  fontSize: 11, color: 'var(--text3)',
                  background: 'var(--surface2)',
                  padding: '1px 7px', borderRadius: 100,
                }}>
                  {col.count}
                </div>
              </div>
              {col.cards.map((card, i) => (
                <KanbanCard key={i} card={card}/>
              ))}
              <button style={{
                width: '100%', padding: '8px',
                border: '1.5px dashed var(--border)',
                borderRadius: 9, background: 'transparent',
                color: 'var(--text3)', fontSize: 12, cursor: 'pointer',
                fontFamily: "'Nunito Sans', sans-serif",
              }}>
                + Adicionar
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
