import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Topbar from '../components/layout/Topbar';

const STEPS = ['Template', 'Dados', 'Revisão', 'PDF'];

export default function Contratos({ onNavigate }) {
  const [step, setStep] = useState(1);
  const [tab, setTab] = useState(0);

  return (
    <AppLayout activeId="contratos" onNavigate={onNavigate}>
      <Topbar
        title="Contratos"
        subtitle="Gerar novo contrato"
        actions={
          <button className="btn btn-primary">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Novo Contrato
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
        <div className="tabs">
          {['Gerar Contrato', 'Templates', 'Histórico (23)'].map((t, i) => (
            <div key={t} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</div>
          ))}
        </div>

        {/* Stepper */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div
                onClick={() => setStep(i)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  flex: 1,
                  background: i === step ? 'var(--brand-pale)' : i < step ? 'var(--green-dim)' : 'var(--white)',
                  border: `1.5px solid ${i === step ? 'var(--brand)' : i < step ? 'var(--green)' : 'var(--border)'}`,
                  borderRadius: 9,
                  padding: '9px 14px',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: i === step ? 'var(--brand)' : i < step ? 'var(--green)' : 'var(--surface3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700,
                  color: i <= step ? 'white' : 'var(--text3)',
                  fontFamily: "'Nunito', sans-serif",
                  flexShrink: 0,
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <div style={{
                  fontSize: 12, fontWeight: 700,
                  color: i === step ? 'var(--brand)' : i < step ? 'var(--green)' : 'var(--text3)',
                  fontFamily: "'Nunito', sans-serif",
                }}>
                  {s}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M6 4l4 4-4 4" stroke="var(--border2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }}>
          <div>
            {/* Template selected */}
            <div className="card" style={{
              padding: '14px 18px', marginBottom: 20,
              borderColor: 'var(--brand)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 38, height: 38, background: 'var(--brand-pale)', borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>
                📄
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>Contrato Padrão — Campanha de Influência</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Template v2.4 — 12 variáveis mapeadas</div>
              </div>
              <button className="btn btn-ghost btn-sm">Trocar</button>
            </div>

            <div className="section-header" style={{ marginBottom: 16 }}>
              <span className="section-title">Dados do Contratante</span>
              <div className="section-line"/>
            </div>
            <div className="fields-2" style={{ marginBottom: 20 }}>
              <div className="field"><label>Empresa</label><input defaultValue="Nike Brasil Ltda."/></div>
              <div className="field"><label>CNPJ</label><input defaultValue="60.643.960/0001-82"/></div>
              <div className="field"><label>Responsável</label><input defaultValue="Carlos Henrique Souza"/></div>
              <div className="field"><label>Cargo</label><input defaultValue="Gerente de Marketing"/></div>
            </div>

            <div className="section-header" style={{ marginBottom: 16 }}>
              <span className="section-title">Dados do Creator</span>
              <div className="section-line"/>
            </div>
            <div className="fields-2" style={{ marginBottom: 20 }}>
              <div className="field"><label>Nome completo</label><input defaultValue="Maria Fernanda Costa"/></div>
              <div className="field"><label>CPF</label><input defaultValue="123.456.789-00"/></div>
              <div className="field"><label>Instagram</label><input defaultValue="@maferfashion"/></div>
              <div className="field"><label>TikTok</label><input defaultValue="@mafertiktok"/></div>
            </div>

            <div className="section-header" style={{ marginBottom: 16 }}>
              <span className="section-title">Escopo & Valores</span>
              <div className="section-line"/>
            </div>
            <div className="fields-3">
              <div className="field">
                <label>Valor (R$)</label>
                <input defaultValue="4.800,00" style={{ color: 'var(--brand)', fontWeight: 700 }}/>
              </div>
              <div className="field"><label>Entregáveis</label><input defaultValue="3 Reels + 5 Stories"/></div>
              <div className="field"><label>Prazo</label><input defaultValue="15/03/2026"/></div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              <button className="btn btn-ghost">Salvar rascunho</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(2)}>
                Continuar → Revisar contrato
              </button>
            </div>
          </div>

          {/* Preview */}
          <div>
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{
                padding: '13px 16px',
                borderBottom: '1px solid var(--border)',
                fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.07em',
                color: 'var(--text2)',
                fontFamily: "'Nunito', sans-serif",
              }}>
                Preview do Contrato
              </div>
              <div style={{ padding: 16, background: 'white', margin: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: '#111', textAlign: 'center', marginBottom: 8, fontFamily: 'serif', textTransform: 'uppercase' }}>
                  Contrato de Prestação de Serviços
                </div>
                <div style={{ fontSize: 8, color: '#444', lineHeight: 1.7, fontFamily: 'serif' }}>
                  <p style={{ marginBottom: 5 }}>Entre <strong>Nike Brasil Ltda.</strong> (CNPJ 60.643.960/0001-82), aqui denominada CONTRATANTE, e <strong>Maria Fernanda Costa</strong> (CPF 123.456.789-00), denominada CREATOR...</p>
                  <p style={{ marginBottom: 4 }}><strong>1. OBJETO:</strong> Criação de conteúdo digital consistindo em 3 (três) Reels e 5 (cinco) Stories para plataforma Instagram...</p>
                  <p style={{ marginBottom: 4 }}><strong>2. VALOR:</strong> R$ 4.800,00 (quatro mil e oitocentos reais)...</p>
                  <p style={{ marginBottom: 4 }}><strong>3. PRAZO:</strong> As entregas deverão ocorrer até 15/03/2026...</p>
                  <p style={{ color: '#bbb', textAlign: 'center', marginTop: 12, fontSize: 7 }}>[ continua... ]</p>
                </div>
              </div>
              <div style={{ padding: '12px', borderTop: '1px solid var(--border)' }}>
                <button className="btn btn-primary" style={{ width: '100%' }}>
                  📥 Exportar PDF
                </button>
              </div>
            </div>

            {/* History mini */}
            <div className="card" style={{ marginTop: 12, overflow: 'hidden' }}>
              <div style={{
                padding: '12px 16px',
                borderBottom: '1px solid var(--border)',
                fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text2)',
                fontFamily: "'Nunito', sans-serif",
              }}>
                Últimos gerados
              </div>
              {[
                { name: 'Rodrigo × Loreal', date: '22/02', status: 'Assinado' },
                { name: 'Julia × Samsung', date: '18/02', status: 'Enviado' },
                { name: 'Pedro × Ambev', date: '12/02', status: 'Assinado' },
              ].map((c, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 16px',
                  borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                }}>
                  <span style={{ fontSize: 14 }}>📄</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{c.date}</div>
                  </div>
                  <span className={`tag ${c.status === 'Assinado' ? 'tag-green' : 'tag-brand'}`}>{c.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
