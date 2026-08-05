# ConectaTech — Plataforma de Capacitação em Hardware

Plataforma web educativa de capacitação em hardware e componentes de computadores, desenvolvida como Atividade Extensionista II do curso CST em ADS — UNINTER 2026.

## 👨‍💻 Sobre o Projeto

**Aluno:** Arthur Harysson Matos Silva — RU: 5226465  
**Instituição:** UNINTER — CST em Análise e Desenvolvimento de Sistemas  
**Finalidade:** Atividade Extensionista II (Projeto) — vale 100% da nota  

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+ instalado
- npm 9+

### Instalação

```bash
# Instalar dependências
npm install

# Aprovar scripts de instalação (necessário para better-sqlite3)
npm approve-scripts better-sqlite3 prisma @prisma/engines unrs-resolver

# Gerar o cliente Prisma
npx prisma generate

# Criar as tabelas no banco de dados
node scripts/create-db.js

# Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:3000**

## 📚 Módulos de Conteúdo

| # | Título | Conteúdo |
|---|--------|----------|
| 1 | Introdução à Informática | História, tipos de computadores, evolução |
| 2 | Processador (CPU) | O que é, como funciona, modelos, gerações |
| 3 | Memória RAM e Armazenamento | RAM vs HD vs SSD, capacidades, velocidades |
| 4 | Placa-mãe e Conectores | Slots, portas, chipset, BIOS |
| 5 | Placa de Vídeo (GPU) e Periféricos | GPU, monitor, teclado, mouse |
| 6 | Manutenção Preventiva | Limpeza, cuidados, problemas comuns |

## 🎯 Funcionalidades

- ✅ Cadastro simples (nome + email, sem senha)
- ✅ Módulos desbloqueados sequencialmente
- ✅ Vídeos do YouTube embutidos
- ✅ Galeria de fotos dos componentes
- ✅ Quiz interativo por módulo (mínimo 60% para passar)
- ✅ Prova Final com 20 questões (nota mínima 60)
- ✅ Certificado digital imprimível

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 16 (App Router) |
| Backend | API Routes do Next.js |
| Banco | SQLite (via Prisma ORM) |
| Estilo | Tailwind CSS v4 |
| Linguagem | TypeScript |

## 📋 Comandos Úteis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção
npm run lint         # Verificar erros de lint
npx prisma studio    # Interface visual do banco
node scripts/create-db.js  # Criar/resetar tabelas
```

## 📁 Estrutura de Pastas

```
conectatech/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Landing / Cadastro
│   │   ├── modulos/
│   │   │   ├── page.tsx              # Lista de módulos
│   │   │   └── [id]/page.tsx         # Módulo individual
│   │   ├── prova-final/page.tsx      # Prova integradora
│   │   ├── certificado/page.tsx      # Certificado digital
│   │   └── api/                      # API Routes
│   └── lib/
│       ├── prisma.ts                 # Cliente Prisma
│       └── modulos.ts                # Dados dos módulos
├── prisma/
│   ├── schema.prisma                 # Schema do banco
│   └── dev.db                        # Banco SQLite
└── public/fotos/                     # Fotos dos componentes
```

---

*Desenvolvido para o projeto extensionista de capacitação tecnológica com a comunidade de Juazeiro do Norte — CE.*
