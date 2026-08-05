# CLAUDE.md — ConectaTech

Plataforma web educativa de capacitacao em hardware e componentes de computadores,
desenvolvida como Atividade Extensionista II do curso CST em ADS — UNINTER 2026.

---

## Contexto do Projeto

**Aluno:** Arthur Harysson Matos Silva — RU: 5226465
**Instituicao:** UNINTER — CST em Analise e Desenvolvimento de Sistemas
**Finalidade:** Atividade Extensionista II (Projeto) — vale 100% da nota
**Aplicacao:** Sessoes presenciais com participantes da comunidade local em Juazeiro do Norte — CE

O objetivo e ensinar hardware e componentes de computadores para pessoas sem conhecimento
previo, atraves de modulos com videos, fotos, quizzes, prova final e emissao de certificado digital.

---

## Stack Tecnologica

| Camada    | Tecnologia              |
|-----------|-------------------------|
| Frontend  | Next.js 14+ (App Router) |
| Backend   | Node.js com API Routes do Next.js |
| Banco     | SQLite (via Prisma ORM) |
| Estilo    | Tailwind CSS            |
| Linguagem | TypeScript              |

> Manter tudo dentro do Next.js (fullstack) para simplificar o deploy e a entrega.

---

## Estrutura de Pastas

```
conectatech/
├── app/
│   ├── page.tsx                  # Landing / Login
│   ├── modulos/
│   │   ├── page.tsx              # Lista de modulos
│   │   └── [id]/
│   │       └── page.tsx          # Modulo individual (video + fotos + quiz)
│   ├── prova-final/
│   │   └── page.tsx              # Prova integradora com nota
│   ├── certificado/
│   │   └── page.tsx              # Certificado de conclusao (imprimivel)
│   └── api/
│       ├── progresso/route.ts    # Salvar progresso do usuario
│       ├── quiz/route.ts         # Salvar resultado do quiz
│       └── certificado/route.ts  # Gerar certificado com nota final
├── components/
│   ├── VideoPlayer.tsx           # Embed YouTube
│   ├── QuizCard.tsx              # Componente de pergunta/resposta
│   ├── ProgressBar.tsx           # Progresso do aluno
│   └── Certificado.tsx           # Layout do certificado imprimivel
├── lib/
│   ├── prisma.ts                 # Cliente Prisma
│   └── modulos.ts                # Dados dos modulos (videos, fotos, quizzes)
├── prisma/
│   └── schema.prisma             # Schema do banco de dados
├── public/
│   └── fotos/                    # Fotos dos componentes de hardware
├── CLAUDE.md                     # Este arquivo
└── README.md
```

---

## Modulos de Conteudo

Cada modulo segue esta estrutura fixa:

```typescript
type Modulo = {
  id: number
  titulo: string
  descricao: string
  videoUrl: string        // URL do YouTube (embed)
  fotos: string[]         // Caminhos das fotos em /public/fotos/
  quiz: Questao[]         // 5 questoes de multipla escolha
}

type Questao = {
  pergunta: string
  alternativas: string[]  // 4 alternativas (A, B, C, D)
  correta: number         // indice da alternativa correta (0-3)
}
```

### Lista de Modulos

| # | Titulo                          | Topicos Principais                        |
|---|---------------------------------|-------------------------------------------|
| 1 | Introducao a Informatica        | Historia, tipos de computadores, evolucao |
| 2 | Processador (CPU)               | O que e, como funciona, modelos, geracoes |
| 3 | Memoria RAM e Armazenamento     | RAM vs HD vs SSD, capacidades, velocidades|
| 4 | Placa-mae e Conectores          | Slots, portas, chipset, BIOS              |
| 5 | Placa de Video (GPU) e Perifericos | GPU, monitor, teclado, mouse            |
| 6 | Manutencao Preventiva           | Limpeza, cuidados, problemas comuns       |

---

## Banco de Dados (Prisma Schema)

```prisma
model Usuario {
  id        Int      @id @default(autoincrement())
  nome      String
  email     String   @unique
  createdAt DateTime @default(now())
  progresso Progresso[]
  resultados ResultadoQuiz[]
  certificado Certificado?
}

model Progresso {
  id        Int      @id @default(autoincrement())
  usuarioId Int
  moduloId  Int
  concluido Boolean  @default(false)
  usuario   Usuario  @relation(fields: [usuarioId], references: [id])
}

model ResultadoQuiz {
  id         Int      @id @default(autoincrement())
  usuarioId  Int
  moduloId   Int
  acertos    Int
  total      Int
  usuario    Usuario  @relation(fields: [usuarioId], references: [id])
}

model Certificado {
  id          Int      @id @default(autoincrement())
  usuarioId   Int      @unique
  notaFinal   Float
  emitidoEm  DateTime @default(now())
  usuario     Usuario  @relation(fields: [usuarioId], references: [id])
}
```

---

## Fluxo do Usuario

```
1. Acessa a plataforma → faz cadastro simples (nome + email)
2. Ve a lista de modulos (bloqueados sequencialmente)
3. Em cada modulo:
   a. Assiste ao video (YouTube embed)
   b. Ve as fotos dos componentes
   c. Responde o quiz (5 questoes)
   d. Modulo marcado como concluido ao acertar minimo de 60%
4. Ao concluir todos os modulos → acessa a Prova Final
5. Prova Final com 20 questoes cobrindo todos os modulos
6. Ao atingir nota minima de 60 → certificado liberado
7. Certificado imprimivel com nome, nota e data
```

---

## Regras de Negocio Importantes

- Modulos sao **desbloqueados sequencialmente** (modulo 2 so abre apos concluir modulo 1)
- Quiz: minimo **60% de acertos** para marcar modulo como concluido
- Prova Final: minimo **60 pontos (de 100)** para emitir certificado
- Certificado exibe: nome do aluno, nota final, data de emissao e carga horaria (8 horas)
- Sistema deve funcionar **sem autenticacao complexa** — apenas nome + email para facilitar o uso no CEU

---

## Convencoes de Codigo

- Usar **TypeScript** em todos os arquivos
- Componentes em **PascalCase** (`QuizCard.tsx`)
- Funcoes e variaveis em **camelCase**
- API Routes seguindo o padrao do **Next.js App Router** (`app/api/rota/route.ts`)
- Estilizacao com **Tailwind CSS** — sem CSS customizado quando possivel
- Dados dos modulos ficam em `lib/modulos.ts` como array estatico (nao no banco)
- Apenas progresso, quizzes e certificados vao para o banco (Prisma + SQLite)

---

## Como Rodar Localmente

```bash
# Instalar dependencias
npm install

# Configurar banco de dados
npx prisma generate
npx prisma db push

# Rodar em desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

---

## Comandos Uteis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de producao
npm run lint         # Verificar erros de lint
npx prisma studio    # Interface visual do banco de dados
npx prisma db push   # Aplicar mudancas no schema
```

---

## O que o Claude Code deve fazer

Ao receber uma tarefa neste projeto:

1. **Sempre consulte este arquivo primeiro** para entender o contexto
2. **Siga a estrutura de pastas** definida acima
3. **Mantenha TypeScript** em todos os arquivos
4. **Use Tailwind** para estilizacao
5. **Nao crie autenticacao complexa** — o projeto precisa ser simples de usar
6. **Dados dos modulos** (videos, fotos, quiz) ficam em `lib/modulos.ts`
7. **Progresso e resultados** ficam no banco via Prisma
8. Ao criar componentes, **priorize acessibilidade** (contraste, tamanho de fonte legivel)
9. O sistema precisa rodar bem em **resolucao 1024x768** (computadores antigos do CEU)
10. **Nao use bibliotecas desnecessarias** — manter o projeto leve e simples

---

## Contexto Academico (para o Claude entender a importancia)

Este projeto e a Atividade Extensionista II do curso CST em ADS da UNINTER.
Vale 100% da nota e precisa comprovar:
- Desenvolvimento da plataforma (link do GitHub)
- Aplicacao com a comunidade (fotos + lista de presenca)
- Video de demonstracao de ate 5 minutos

O codigo precisa estar no GitHub publico para entrega academica.