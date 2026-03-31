# TASKS.md — Hair Day ✂️ Frontend

> Planejamento completo de implementação baseado no PRD.md

---

## Fase 1: Setup & Dependências

- [x] Instalar Tailwind CSS v4 (`@tailwindcss/vite`)
- [x] Instalar Phosphor Icons (`@phosphor-icons/react` e `@types/node`)
- [x] Instalar ShadCN/UI dependências base (`clsx`, `tailwind-merge`)
- [x] Configurar aliases do projeto para `@/*` no `tsconfig.app.json` e `vite.config.ts`
- [x] Criar estrutura de config do ShadCN (`components.json`) e utilitário `src/lib/utils.ts`
- [ ] Configurar Google Fonts (Catamaran) no `index.html`
- [ ] Adicionar componentes ShadCN necessários: `button`, `calendar`, `popover`

---

## Fase 2: Design System & Configuração

- [x] Configurar `index.css` com Tailwind v4 + design tokens (cores, tipografia)
- [x] Extrair paleta de cores para sintaxe `@theme` (yellow, gray)
- [x] Adaptar ShadCN base (variáveis `:root`) em `@layer base`
- [x] Garantir font-family Catamaran como padrão no body

---

## Fase 3: Tipos, Utilitários & Hooks

- [x] Criar `src/types/appointment.ts` — interface `Appointment`
- [x] Criar `src/utils/periods.ts` — constantes `PERIODS`, type `Period`, helpers
- [x] Criar `src/hooks/useAppointments.ts` — hook com add, remove, filter (usando map/filter/reduce)

---

## Fase 4: Componentes UI Base

- [x] Criar `src/components/AppLogo.tsx` — Logo "HairDay ✂️"
- [x] Criar `src/components/ui/` — componentes ShadCN customizados (button, calendar, popover)

---

## Fase 5: Componentes Sidebar

- [x] Criar `src/components/Sidebar/DateInput.tsx` — seletor de data com calendário dropdown
- [x] Criar `src/components/Sidebar/TimeSelect.tsx` — botão individual de horário (default/hover/selected/disabled)
- [x] Criar `src/components/Sidebar/TimeGrid.tsx` — grid de horários agrupados por período
- [x] Criar `src/components/Sidebar/ScheduleForm.tsx` — formulário completo (data + horários + cliente + botão)
- [x] Criar `src/components/Sidebar/Sidebar.tsx` — container da sidebar

---

## Fase 6: Componentes Agenda

- [x] Criar `src/components/Agenda/AppointmentCard.tsx` — card com horário, nome, lixeira
- [x] Criar `src/components/Agenda/EmptyState.tsx` — mensagem estado vazio por período
- [x] Criar `src/components/Agenda/PeriodSection.tsx` — seção com ícone, label, faixa horária, lista
- [x] Criar `src/components/Agenda/Agenda.tsx` — container com header + data input + seções

---

## Fase 7: Layout Principal

- [x] Atualizar `src/App.tsx` — layout principal com Sidebar + Agenda
- [x] Atualizar `index.html` — meta tags, título, link Catamaran

---

## Fase 8: Verificação & Critérios de Aceitação

- [x] `npm run dev` inicia sem erros
- [x] Layout fiel ao design (tema escuro, cores douradas)
- [x] Logo visível no topo esquerdo
- [x] Formulário sidebar funcional (data, horários, cliente, botão)
- [x] Horários agrupados por período no formulário
- [x] Seleção de horário com feedback visual (amarelo)
- [x] Input de cliente com ícone e placeholder
- [x] Botão "AGENDAR" disabled quando incompleto
- [x] Agendamento aparece na lista correta
- [x] Agendamentos agrupados por período com ícone/faixa
- [x] Estado vazio exibe mensagem
- [x] Exclusão funciona via lixeira
- [x] Horários agendados ficam disabled
- [x] TypeScript sem erros
- [x] `npm run build` sem erros
