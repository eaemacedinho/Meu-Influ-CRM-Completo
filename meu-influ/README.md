# 🐑 Meu Influ — App

CRM & gestão operacional para a Meu Influ Creative Agency.

## Stack
- React 18 + Vite
- CSS puro com design system customizado
- Zero dependências de UI externas

## Design System
- **Cor primária:** `#0033FF` (electric blue)
- **Tipografia:** Nunito (display, 900) + Nunito Sans (body)
- **Mascote:** 🐑 (ovelha kawaii)
- **Border radius:** 14px cards, 100px pills
- **Background:** `#F5F6FF` (azul claro)

## Páginas implementadas
| Rota | Tela |
|------|------|
| Dashboard | Visão geral com stats, atividade, pipeline |
| Campanhas | Kanban board com 5 colunas |
| Influenciadores | Tabela com filtros por nicho |
| Inbox WhatsApp | Chat UI com lista de conversas |
| Contratos | Wizard 4 etapas com preview PDF |
| Propostas | Tabela com summary cards |
| Exclusividade | Funil de aplicações de recrutamento |
| Engajamento | Análise Instagram com mini charts |

## Setup

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

## Importar no Lovable
1. Crie um novo projeto no Lovable
2. Connect com GitHub e faça push desta pasta
3. O Lovable detecta automaticamente como projeto Vite + React

## Estrutura
```
src/
  components/
    layout/
      AppLayout.jsx   ← Container principal
      Sidebar.jsx     ← Nav lateral azul com mascote
      Topbar.jsx      ← Header com título e ações
  pages/
    Dashboard.jsx
    Campanhas.jsx
    Influenciadores.jsx
    Inbox.jsx
    Contratos.jsx
    Propostas.jsx
    Exclusividade.jsx
    Engajamento.jsx
  styles/
    globals.css       ← Design system completo
  App.jsx             ← Router simples com useState
  main.jsx            ← Entry point
```
