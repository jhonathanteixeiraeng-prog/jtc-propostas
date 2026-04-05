# JTC Engenharia – Gerador de Propostas Comerciais

Sistema web profissional para geração e gestão de propostas comerciais da JTC Engenharia.

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js 18+ (recomendado v20+)
- npm ou yarn

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar banco de dados

```bash
npm run db:push
```

### 3. Popular com dados de demonstração

```bash
npm run db:seed
```

### 4. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:3000**

---

## 📦 Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run db:push` | Atualiza o schema do banco |
| `npm run db:seed` | Popula o banco com dados de exemplo |
| `npm run db:studio` | Abre o Prisma Studio (admin do banco) |

---

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── clientes/             # Módulo de clientes
│   ├── servicos/             # Biblioteca de serviços
│   ├── propostas/            # Propostas + Wizard + Preview
│   ├── historico/            # Histórico completo
│   ├── configuracoes/        # Configurações
│   └── api/                  # API Routes
├── components/
│   ├── layout/               # Sidebar, Header
│   └── ui/                   # Componentes base
├── hooks/                    # React hooks
└── lib/                      # Prisma, utils
prisma/
├── schema.prisma             # Schema do banco
└── seed.ts                   # Dados de demonstração
```

---

## 🎨 Stack Tecnológica

- **Next.js 15** – Framework React com App Router
- **TypeScript** – Tipagem estática
- **Tailwind CSS** – Estilização utility-first
- **Prisma ORM** – Banco de dados (SQLite para dev)
- **jsPDF + html2canvas** – Geração de PDF
- **Lucide React** – Ícones

## 🏢 JTC Engenharia

Sistema desenvolvido exclusivamente para uso interno da JTC Engenharia.
