import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const CONVERSATIONS = [
  {
    id: 1, name: 'Nike Brasil', contact: 'Carlos Henrique', time: '14:22',
    preview: 'Oi! Conseguimos fechar o valor de R$48k para...',
    unread: true, gradient: '#FF6B2B,#F13596', initial: 'N',
    messages: [
      { from: 'them', text: 'Oi pessoal! Tudo bem? Conseguimos confirmar o budget de R$48k para a campanha Verão. Podem adiantar o casting com os perfis fitness e lifestyle que discutimos semana passada?', time: '14:20' },
      { from: 'me', text: 'Ótimo Carlos! Já temos um casting de 20 creators pré-selecionados. Posso mandar o deck agora para vocês?', time: '14:21' },
      { from: 'them', text: 'Perfeito! Manda sim. O prazo pra aprovação do casting é sexta 28/02. Precisamos também fechar contrato até 03/03.', time: '14:22' },
    ],
  },
  {
    id: 2, name: 'Loreal Paris', contact: 'Amanda Silva', time: '11:05',
    preview: 'Precisamos de 6 creators para o lançamento...',
    unread: false, gradient: '#8B5CF6,#3B82F6', initial: 'L',
    messages: [
      { from: 'them', text: 'Olá! Precisamos de 6 creators para o lançamento da nova linha. Vocês conseguem indicar perfis de beleza?', time: '11:05' },
    ],
  },
  {
    id: 3, name: 'Samsung Brasil', contact: 'Beatriz Moura', time: '09:44',
    preview: 'Briefing do Galaxy S25 está pronto para revisão',
    unread: true, gradient: '#0033FF,#3B82F6', initial: 'S',
    messages: [
      { from: 'them', text: 'Briefing do Galaxy S25 está pronto para revisão. Quando vocês têm disponibilidade para uma call?', time: '09:44' },
    ],
  },
  {
    id: 4, name: 'Ambev', contact: 'Felipe Costa', time: 'Ontem',
    preview: 'Aprovamos o casting final do Réveillon',
    unread: false, gradient: '#F13596,#8B5CF6', initial: 'A',
    messages: [
      { from: 'them', text: 'Aprovamos o casting final do Réveillon! Podem iniciar os contratos com os 12 selecionados.', time: 'Ontem' },
    ],
  },
];

export default function Inbox({ onNavigate }) {
  const [active, setActive] = useState(0);

  const conv = CONVERSATIONS[active];

  return (
    <AppLayout activeId="inbox" onNavigate={onNavigate}>
      <Topbar
        title="Inbox WhatsApp"
        subtitle="7 conversas não lidas"
        actions={
          <div style={{ display: 'flex', gap: 6 }}>
            {['Não lido (7)', 'Todos', 'Jobs'].map((f, i) => (
              <button key={f} className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>{f}</button>
            ))}
          </div>
        }
      />

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '280px 1fr', overflow: 'hidden' }}>
        {/* List */}
        <div style={{ borderRight: '1.5px solid var(--border)', overflowY: 'auto', background: 'var(--white)' }}>
          {CONVERSATIONS.map((c, i) => (
            <div
              key={c.id}
              onClick={() => setActive(i)}
              style={{
                padding: '13px 15px',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                background: i === active ? 'var(--brand-pale)' : 'transparent',
                transition: 'background 0.1s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 5 }}>
                <div className="avatar avatar-md" style={{ background: `linear-gradient(135deg, ${c.gradient})` }}>
                  {c.initial}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div style={{ fontSize: 13, fontWeight: c.unread ? 700 : 600, color: i === active ? 'var(--brand)' : 'var(--text)' }}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text3)', flexShrink: 0 }}>{c.time}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{c.contact}</div>
                </div>
                {c.unread && (
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand)', flexShrink: 0, marginTop: 4 }}/>
                )}
              </div>
              <div style={{
                fontSize: 12, color: 'var(--text3)',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                paddingLeft: 46,
              }}>
                {c.preview}
              </div>
            </div>
          ))}
        </div>

        {/* Chat */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Chat header */}
          <div style={{
            padding: '12px 20px',
            borderBottom: '1.5px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'var(--white)',
          }}>
            <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${conv.gradient})` }}>
              {conv.initial}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{conv.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{conv.contact}</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button className="btn btn-ghost btn-sm">Ver campanha</button>
              <button className="btn btn-primary btn-sm">Criar oportunidade</button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--bg)' }}>
            {conv.messages.map((m, i) => (
              <div key={i} style={{ maxWidth: '65%', alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  padding: '10px 14px',
                  borderRadius: m.from === 'me' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  fontSize: 13, lineHeight: 1.5,
                  background: m.from === 'me' ? 'var(--brand)' : 'var(--white)',
                  color: m.from === 'me' ? 'white' : 'var(--text)',
                  boxShadow: 'var(--shadow-sm)',
                  border: m.from === 'me' ? 'none' : '1px solid var(--border)',
                }}>
                  {m.text}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 4, textAlign: m.from === 'me' ? 'right' : 'left' }}>
                  {m.from === 'me' ? `Você — ` : `${conv.contact} — `}{m.time}
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                background: 'var(--brand-pale)',
                border: '1px solid var(--border2)',
                borderRadius: 9,
                padding: '8px 16px',
                fontSize: 12,
                color: 'var(--brand)',
                fontWeight: 600,
              }}>
                💡 Oportunidade detectada — Deseja criar uma nova campanha?
              </div>
            </div>
          </div>

          {/* Input */}
          <div style={{
            padding: '12px 16px',
            borderTop: '1.5px solid var(--border)',
            display: 'flex', gap: 8,
            background: 'var(--white)',
          }}>
            <input
              placeholder="Digite uma mensagem..."
              style={{
                flex: 1,
                padding: '9px 14px',
                background: 'var(--surface2)',
                border: '1.5px solid var(--border)',
                borderRadius: 100,
                fontSize: 13,
              }}
            />
            <button className="btn btn-ghost btn-icon">📎</button>
            <button className="btn btn-primary">Enviar</button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
