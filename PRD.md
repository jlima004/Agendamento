# PRD — Hair Day ✂️

> Plataforma de agendamento de cortes de cabelo

---

## 1. Visão Geral

**Hair Day** é uma aplicação web de agendamento de cortes de cabelo. O usuário pode selecionar uma data, horário e informar o nome do cliente para criar um agendamento. Os agendamentos são exibidos em uma lista agrupada por período do dia (Manhã, Tarde e Noite).

**Origem:** Desafio de formação React — Rocketseat
**Design:** Figma (Millena Martins — Product Designer @Rocketseat)

---

## 2. Stack Tecnológica

| Tecnologia         | Versão / Detalhes                 |
| ------------------ | --------------------------------- |
| **React**          | v19 (com React Compiler)          |
| **Vite**           | v8+                               |
| **TypeScript**     | v6+                               |
| **Tailwind CSS**   | v4 (CSS-first config)             |
| **ShadCN/UI**      | Registry components               |
| **Phosphor Icons** | Biblioteca de ícones do projeto   |
| **Google Fonts**   | Catamaran                         |

---

## 3. Design System (extraído do Figma)

### 3.1 Paleta de Cores

#### Cores do Produto (Accent)

| Token          | Hex       | Uso                                     |
| -------------- | --------- | ---------------------------------------- |
| `yellow-light` | `#DBC170` | Bordas de botão, badges                  |
| `yellow`       | `#B8952E` | Botão primário, seleção de horário ativa |
| `yellow-dark`  | `#846F2E` | Hover de botão, estados ativos           |

#### Cores Base (Gray Scale)

| Token      | Hex       | Uso                           |
| ---------- | --------- | ------------------------------ |
| `gray-100` | `#F5F4F5` | Texto primário em destaque     |
| `gray-200` | `#B2AFB6` | Texto secundário, labels       |
| `gray-300` | `#98959D` | Placeholder, texto desabilitado|
| `gray-400` | `#7A767F` | Ícones inativos, bordas sutis  |
| `gray-500` | `#3E3C41` | Bordas de input, separadores   |
| `gray-600` | `#2E2C30` | Background de input, cards     |
| `gray-700` | `#232225` | Background da sidebar          |
| `gray-800` | `#19181B` | Background principal           |
| `gray-900` | `#050505` | Background base da aplicação   |

### 3.2 Tipografia

**Font Family:** `Catamaran` (Google Fonts)

| Token      | Size | Line Height | Weight      | Uso                          |
| ---------- | ---- | ----------- | ----------- | ----------------------------- |
| `Title Lg` | 32px | 24px        | Bold (700)  | Títulos de seção              |
| `Title Md` | 16px | 24px        | Bold (700)  | Subtítulos, labels de período |
| `Title Sm` | 14px | 20px        | Bold (700)  | Labels de campos              |
| `Text Md`  | 16px | 24px        | Regular     | Texto de corpo                |
| `Text Sm`  | 14px | 20px        | Regular     | Descrições, horários, nomes   |

### 3.3 Ícones

**Biblioteca:** [Phosphor Icons](https://phosphoricons.com)

| Ícone            | Contexto                             |
| ---------------- | ------------------------------------- |
| `SunHorizon`     | Ícone do período Manhã                |
| `CloudSun`       | Ícone do período Tarde                |
| `MoonStars`      | Ícone do período Noite                |
| `UserSquare`     | Ícone dentro do Text Input (cliente)  |
| `CalendarBlank`  | Ícone dentro do Data Input            |
| `CaretDown`      | Ícone de dropdown do Data Input       |
| `CaretRight`     | Navegação de mês (avançar)            |
| `CaretLeft`      | Navegação de mês (voltar)             |
| `Trash`          | Botão de excluir agendamento          |

---

## 4. Layout da Aplicação

```
┌──────────────────────────────────────────────────────────┐
│ HairDay ✂️  (Logo - topo esquerdo)                        │
├───────────────────────┬──────────────────────────────────┤
│                       │                                  │
│    SIDEBAR            │         AGENDA                   │
│    (Schedule)         │         (Lista de Agendamentos)  │
│                       │                                  │
│  ┌─────────────────┐  │  ┌────────────────────────────┐  │
│  │ Título           │  │  │ Header: "Sua agenda"       │  │
│  │ Subtítulo        │  │  │ + Data Input [dd/mm/yyyy]  │  │
│  │                  │  │  ├────────────────────────────┤  │
│  │ [Data Input]     │  │  │ ☀ Manhã         09h-12h    │  │
│  │                  │  │  │   11:00  Ryan Dorwart  🗑   │  │
│  │ Horários:        │  │  ├────────────────────────────┤  │
│  │  Manhã:          │  │  │ ⛅ Tarde         13h-18h    │  │
│  │  [09] [10] [11]  │  │  │   13:00  Livia Curtis   🗑  │  │
│  │  [12]            │  │  │   14:00  Randy Calzoni  🗑  │  │
│  │                  │  │  │   16:00  Marley Franci  🗑  │  │
│  │  Tarde:          │  │  │   17:00  Jaylon Kors..  🗑  │  │
│  │  [13] [14] [15]  │  │  ├────────────────────────────┤  │
│  │  [16] [17] [18]  │  │  │ 🌙 Noite         19h-21h    │  │
│  │                  │  │  │   21:00  Maria Herwitz  🗑  │  │
│  │  Noite:          │  │  └────────────────────────────┘  │
│  │  [19] [20] [21]  │  │                                  │
│  │                  │  │                                  │
│  │ [Cliente Input]  │  │                                  │
│  │                  │  │                                  │
│  │ [== AGENDAR ==]  │  │                                  │
│  └─────────────────┘  │                                  │
└───────────────────────┴──────────────────────────────────┘
```

**Dimensões do Figma:**
- Viewport total: `1440 × 900`
- Sidebar (Schedule): `498px` de largura
- Agenda: `906px` de largura
- Conteúdo da Sidebar: padding `80px` horizontal
- Conteúdo da Agenda: padding `112px` horizontal

---

## 5. Componentes

### 5.1 `Button` (Botão Agendar)

| Estado       | Descrição                                         |
| ------------ | ------------------------------------------------- |
| **Default**  | Fundo `yellow` (#B8952E), texto preto, uppercase  |
| **Hover**    | Fundo `yellow-dark` (#846F2E) ou brilho acentuado |
| **Disabled** | Fundo esmaecido, opacidade reduzida, sem cursor   |

- Largura: `338px`, Altura: `56px`
- Texto: **"AGENDAR"** (uppercase, bold)
- Border-radius: arredondado

### 5.2 `TextInput` (Input de Cliente)

| Estado             | Descrição                                               |
| ------------------ | -------------------------------------------------------- |
| **Empty/Default**  | Placeholder "Nome do cliente", ícone `UserSquare` à esquerda |
| **Empty/Active**   | Borda dourada (yellow), cursor ativo                     |
| **Filled/Default** | Texto preenchido, ícone à esquerda                       |
| **Filled/Active**  | Texto preenchido, borda dourada                          |

- Largura: `338px`, Altura: `48px`
- Ícone: `UserSquare` (Phosphor Icons)
- Background: `gray-600` (#2E2C30)

### 5.3 `DataInput` (Seletor de Data)

| Estado      | Descrição                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| **Default** | Exibe data formatada (dd/mm/yyyy), ícone `CalendarBlank` à esquerda, `CaretDown` à direita             |
| **Open**    | Abre calendário dropdown                                                                                |

- Largura: `338px` (sidebar) / `152px` (agenda header)
- Altura: `48px`

### 5.4 `TimeSelect` (Seletor de Horário)

| Estado        | Descrição                                       |
| ------------- | ------------------------------------------------ |
| **Default**   | Fundo `gray-600`, borda `gray-500`, texto claro  |
| **Hover**     | Borda mais clara, leve destaque                   |
| **Selected**  | Fundo `yellow`, texto escuro, borda `yellow`      |
| **Disabled**  | Opacidade reduzida, texto `gray-400`, sem cursor  |

- Largura: `78.5px`, Altura: `40px`
- Texto: formato `HH:00`

### 5.5 `ButtonIcon` (Botão Lixeira)

| Estado      | Descrição                          |
| ----------- | ----------------------------------- |
| **Default** | Ícone `Trash` em `gray-400`         |
| **Hover**   | Ícone `Trash` com cor mais intensa   |

- Tamanho: `16×16px` (ícone), área clicável: `32×32px`

---

## 6. Funcionalidades

### 6.1 ➕ Adicionar Agendamento

**Fluxo:**
1. Usuário seleciona uma **data** no `DataInput`
2. Usuário seleciona um **horário** nos botões `TimeSelect`
3. Usuário informa o **nome do cliente** no `TextInput`
4. Usuário clica no botão **"AGENDAR"**
5. Agendamento é adicionado à lista e aparece imediatamente no período correto

**Validações:**
- Todos os campos são obrigatórios (data, horário, cliente)
- O botão "AGENDAR" deve ficar **disabled** enquanto algum campo estiver vazio
- Horários já agendados para a data selecionada devem ficar **disabled** no `TimeSelect`
- Após agendar: limpar campos de horário e cliente (manter data selecionada)

### 6.2 🗑️ Remover Agendamento

**Fluxo:**
1. Usuário clica no ícone de **lixeira** (🗑️) ao lado do agendamento
2. O agendamento é removido imediatamente da lista
3. O horário correspondente volta a ficar disponível no `TimeSelect`

### 6.3 📊 Agrupamento por Períodos

Os agendamentos devem ser agrupados e exibidos de acordo com três períodos:

| Período   | Ícone        | Faixa Horária | Horários Disponíveis                              |
| --------- | ------------ | ------------- | -------------------------------------------------- |
| **Manhã** | `SunHorizon` | 09h - 12h     | 09:00, 10:00, 11:00, 12:00                         |
| **Tarde** | `CloudSun`   | 13h - 18h     | 13:00, 14:00, 15:00, 16:00, 17:00, 18:00           |
| **Noite** | `MoonStars`  | 19h - 21h     | 19:00, 20:00, 21:00                                 |

**Estado vazio por período:**
> "Você ainda não tem agendamentos cadastrados nesse período."

---

## 7. Modelo de Dados

### 7.1 Interface `Appointment`

```typescript
interface Appointment {
  id: string;         // UUID único
  clientName: string; // Nome do cliente
  date: string;       // Data no formato ISO (YYYY-MM-DD)
  time: string;       // Horário no formato HH:mm (ex: "09:00")
}
```

### 7.2 Constantes de Período

```typescript
type Period = 'morning' | 'afternoon' | 'night';

const PERIODS: Record<Period, { label: string; range: string; hours: number[] }> = {
  morning:   { label: 'Manhã', range: '09h-12h', hours: [9, 10, 11, 12] },
  afternoon: { label: 'Tarde', range: '13h-18h', hours: [13, 14, 15, 16, 17, 18] },
  night:     { label: 'Noite', range: '19h-21h', hours: [19, 20, 21] },
};
```

---

## 8. Estrutura de Componentes

```
src/
├── components/
│   ├── AppLogo.tsx              # Logo "HairDay ✂️"
│   ├── Sidebar/
│   │   ├── Sidebar.tsx          # Container da sidebar
│   │   ├── ScheduleForm.tsx     # Formulário de agendamento
│   │   ├── DateInput.tsx        # Input de data com calendário
│   │   ├── TimeSelect.tsx       # Botão de seleção de horário
│   │   └── TimeGrid.tsx         # Grid de horários por período
│   ├── Agenda/
│   │   ├── Agenda.tsx           # Container da listagem
│   │   ├── PeriodSection.tsx    # Seção de período (Manhã/Tarde/Noite)
│   │   ├── AppointmentCard.tsx  # Card individual de agendamento
│   │   └── EmptyState.tsx       # Mensagem de estado vazio
│   └── ui/                      # Componentes ShadCN
│       ├── button.tsx
│       ├── input.tsx
│       └── calendar.tsx
├── types/
│   └── appointment.ts           # Tipos TypeScript
├── utils/
│   └── periods.ts               # Constantes e helpers de período
├── hooks/
│   └── useAppointments.ts       # Hook de gerenciamento de agendamentos
├── App.tsx                      # Layout principal
├── main.tsx                     # Entry point
└── index.css                    # Tailwind + design tokens
```

---

## 9. Regras de Negócio

1. **Unicidade de horário:** Não é possível agendar dois clientes no mesmo horário e data.
2. **Horários fixos:** Apenas horários cheios (HH:00) são aceitos, conforme lista definida por período.
3. **Persistência:** Estado mantido apenas em memória (React state). Sem backend.
4. **Ordenação:** Agendamentos dentro de cada período ordenados por horário (crescente).
5. **Filtragem por data:** A agenda exibe agendamentos apenas da data selecionada no `DataInput` do header.
6. **Desabilitação de horários:** Horários já agendados na data selecionada da sidebar devem aparecer como `disabled` no `TimeSelect`.

---

## 10. Métodos de Array Obrigatórios

A implementação deve utilizar explicitamente:

| Método   | Uso                                                      |
| -------- | --------------------------------------------------------- |
| `map`    | Renderizar lista de agendamentos e botões de horário      |
| `filter` | Filtrar agendamentos por data e período; remover item     |
| `reduce` | Agrupar agendamentos por período                          |

---

## 11. Critérios de Aceitação

- [ ] Aplicação inicia sem erros com `npm run dev`
- [ ] Layout fiel ao design do Figma (tema escuro, cores douradas)
- [ ] Logo "HairDay ✂️" visível no topo esquerdo
- [ ] Sidebar com formulário completo (data, horários, cliente, botão)
- [ ] Horários agrupados por período no formulário (Manhã, Tarde, Noite)
- [ ] Seleção de horário com feedback visual (estado selected em amarelo)
- [ ] Input de cliente com ícone e placeholder funcional
- [ ] Botão "AGENDAR" disabled quando formulário incompleto
- [ ] Agendamento adicionado aparece imediatamente na lista correta
- [ ] Cada agendamento exibe: horário, nome do cliente, botão lixeira
- [ ] Agendamentos agrupados por período com ícone e faixa horária
- [ ] Estado vazio exibe mensagem quando período não tem agendamentos
- [ ] Exclusão de agendamento funciona ao clicar na lixeira
- [ ] Horários já agendados ficam disabled no TimeSelect
- [ ] Código limpo, sem comentários desnecessários
- [ ] Tipografia Catamaran aplicada corretamente
- [ ] Ícones Phosphor Icons utilizados conforme design
- [ ] TypeScript sem erros de tipo
- [ ] Build de produção sem erros (`npm run build`)
