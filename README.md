# ExecutiveAI Pro - Business Management SaaS Platform

**Full-stack SaaS com IA, Dashboard Executivo, WhatsApp Business, Workspace estilo Notion e muito mais.**

---

## ⚡ Quick Start

```bash
# 1. Instalar dependências
npm install

# 2. Sincronizar banco de dados
npm run db:push

# 3. Iniciar servidor
npm run dev
```

**Login:** daviemericko@gmail.com / 123456

---

## 🚀 NOVO: Export Otimizado - Economize 95% de Créditos!

### ⚠️ IMPORTANTE: Gasto de Créditos

**Problema:** Exportar este projeto SEM otimização gasta **~500 créditos**!

**Solução:** Com otimização, gasta apenas **~25 créditos** (economia de 95%)

### 📦 Como Exportar (3 comandos)

**PASSO 1:** Antes de exportar (no Replit atual)
```bash
bash limpar-antes-exportar.sh
```

**PASSO 2:** Exportar para GitHub
```bash
git add .
git commit -m "Otimizado para export"
git push origin main
```

**PASSO 3:** Depois de importar (no Replit novo)
```bash
bash restaurar-apos-importar.sh
```

**📖 Guia completo:** Veja [GUIA_EXPORT_OTIMIZADO.md](GUIA_EXPORT_OTIMIZADO.md)

### 💰 Comparação de Custos

| Métrica | Sem Otimização | Com Otimização | Economia |
|---------|---------------|----------------|----------|
| **Tamanho** | 842MB | 40MB | **95%** |
| **Créditos** | ~500 | ~25 | **95%** |
| **Tempo** | 30-40min | ~10min | **75%** |

---

## ✨ Recursos Principais

- 🎯 **Dashboard Executivo** - Métricas em tempo real
- 📅 **Google Calendar** - Sincronização automática
- 🔐 **Autenticação Biométrica** - Login seguro via impressão digital/face
- 📊 **Workspace Notion** - Editor rico, databases, kanban
- 💳 **Pluggy Banking** - Integração com 200+ bancos brasileiros
- 📎 **Gestão de Arquivos** - Upload com OCR automático via N8N
- 📱 **PWA** - App instalável com notificações push
- 📞 **WhatsApp Business** - Mensagens via Evolution API + **Etiquetas Automáticas** 🏷️
- 🌙 **UI Premium** - Dark theme com glassmorphism

---

## 🏷️ NOVO: Etiquetas Automáticas WhatsApp

**Sistema totalmente automático que sincroniza formulários do Supabase com etiquetas coloridas no WhatsApp!**

### ✅ Como Funciona (Zero Configuração)

1. **Usuário preenche formulário** → Salvo em `form_submissions` no Supabase
2. **Sistema sincroniza automaticamente** → A cada 2 minutos + no startup
3. **Etiqueta aparece no WhatsApp** → Colorida baseada no status do formulário

### 🎨 Etiquetas Disponíveis

- 🟢 **Aprovado formulário** - Verde (formulário aprovado)
- 🔴 **Reprovado formulário** - Vermelho (formulário reprovado)
- 🟡 **Formulário incompleto** - Amarelo (formulário iniciado)
- ⚪ **Contato inicial** - Cinza (novo contato)
- 🟠 **Reunião pendente** - Laranja (aguardando agendamento)
- 🔵 **Reunião marcada** - Azul (reunião agendada)
- 🟣 **Consultor** - Roxo (lead qualificado)

**📖 Guia completo:** Veja [WHATSAPP_LABELS_AUTO_SYNC.md](WHATSAPP_LABELS_AUTO_SYNC.md)

---

## 🏗️ Tech Stack

**Frontend:**
- React 18 + TypeScript + Vite
- Tailwind CSS + Radix UI + Shadcn/ui
- React Query (TanStack)
- Wouter (routing)

**Backend:**
- Express.js + TypeScript
- PostgreSQL + Drizzle ORM
- JWT + Sessions
- Multi-tenant support

**Integrações (opcionais):**
- Pluggy.ai, Supabase, Google Calendar
- Evolution API (WhatsApp), N8N, Sentry, Resend

---

## 📁 Estrutura do Projeto

```
├── src/                    # Frontend React
│   ├── platforms/          # Desktop/Mobile
│   ├── components/         # UI components
│   └── hooks/              # React Query hooks
├── server/                 # Backend Express API
│   ├── routes/             # API endpoints
│   ├── lib/                # Utilities
│   ├── formularios/        # Forms platform
│   └── index.ts            # Entry point
├── shared/                 # Shared types
│   └── db-schema.ts        # Drizzle schema
└── public/                 # Static assets
```

---

## 🔧 Desenvolvimento

### Comandos Principais

```bash
# Desenvolvimento
npm run dev              # Inicia servidor (porta 5000)

# Banco de dados
npm run db:push          # Sincroniza schema
npm run db:push --force  # Force reset (cuidado!)

# Build
npm run build            # Build para produção
npm start                # Inicia produção
```

### Variáveis de Ambiente

**Obrigatórias:**
- `DATABASE_URL` - PostgreSQL (auto-configurado pelo Replit)
- `JWT_SECRET` - Chave JWT
- `SESSION_SECRET` - Chave de sessão

**Opcionais (configure via UI em `/configuracoes`):**
- Supabase, Google Calendar, WhatsApp
- Pluggy, Sentry, Resend, Redis

---

## 🚀 Deploy para Produção

### Configuração

O projeto já está configurado para deploy VM no Replit:

- **Tipo:** VM (servidor persistente)
- **Build:** `npm run build`
- **Run:** `npm start`
- **Porta:** 5000

### Checklist Pré-Deploy

1. ✅ Definir variáveis de ambiente
2. ✅ Trocar JWT_SECRET e SESSION_SECRET
3. ✅ Atualizar credenciais de login
4. ✅ Testar build: `npm run build`
5. ✅ Clicar em "Deploy" no Replit

---

## 📖 Documentação Completa

- **[GUIA_EXPORT_OTIMIZADO.md](GUIA_EXPORT_OTIMIZADO.md)** - ⚡ Como economizar 95% de créditos
- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Documentação técnica completa
- **[replit.md](replit.md)** - Estado do projeto e configurações

---

## 🎯 API Endpoints Principais

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/biometric/register-start` - Registrar biometria
- `POST /api/biometric/verify` - Verificar biometria

### Funcionalidades
- `GET /api/dashboard/metrics` - Métricas do dashboard
- `GET /api/clients` - Gestão de clientes
- `GET /api/workspace/pages` - Páginas do workspace
- `GET /api/pluggy/transactions` - Transações bancárias
- `GET /api/evolution/qrcode` - QR Code WhatsApp
- `GET /health` - Health check

---

## 🔒 Segurança

**Desenvolvimento:**
- Usa credenciais padrão (INSEGURO)
- JWT e Session secrets padrão

**Produção:**
- ⚠️ OBRIGATÓRIO trocar JWT_SECRET e SESSION_SECRET
- ⚠️ Usar senhas bcrypt
- ⚠️ Nunca commitar secrets
- ✅ Rate limiting habilitado (5 req/15min em auth)

---

## 🐛 Troubleshooting

### App não carrega
```bash
npm run dev
# Verificar logs em http://localhost:5000
```

### Erro de banco de dados
```bash
npm run db:push --force
```

### Workflow não inicia
1. Verificar que `npm install` foi executado
2. Confirmar que DATABASE_URL está configurado
3. Checar logs do workflow

---

## 📊 O Que Preservar ao Exportar

✅ **100% preservado:**
- Todo código-fonte (Frontend + Backend)
- Todas configurações (package.json, configs)
- Todas funcionalidades (Dashboard, WhatsApp, Workspace, etc)
- Schema do banco de dados (Drizzle)
- Automações e filas de background
- Integrações configuradas (salvas no DB)

❌ **Removido ao exportar (e regenerado):**
- node_modules (746MB) → `npm install`
- Backups .git antigos (46MB)
- Documentação duplicada (17.6MB)
- Cache temporário (80KB)

**Resultado:** 842MB → 40MB (95% menor!)

---

## 💡 Dicas de Economia de Créditos

✅ **SEMPRE:**
- Execute `limpar-antes-exportar.sh` antes de exportar
- Use "Skip" (não Agent) ao importar
- Execute `restaurar-apos-importar.sh` após importar

❌ **NUNCA:**
- Faça commit de node_modules
- Use Agent no import do GitHub
- Exporte sem limpar primeiro

**💰 Economia por ciclo: ~475 créditos!**

---

## 🎓 Scripts Disponíveis

```bash
# Otimização de export
bash limpar-antes-exportar.sh      # ANTES de exportar
bash restaurar-apos-importar.sh    # DEPOIS de importar

# Verificação
du -sh .                           # Ver tamanho do projeto
npm run dev                        # Testar localmente
```

---

## 📞 Suporte

**Login de Teste:**
- Email: daviemericko@gmail.com
- Senha: 123456

**Problemas Comuns:**
- Schema do DB: `npm run db:push --force`
- Dependências: `npm install`
- Port 5000 ocupada: Verificar workflow

**Links Úteis:**
- [Guia de Export Otimizado](GUIA_EXPORT_OTIMIZADO.md)
- [Documentação Completa](DOCUMENTATION.md)

---

## 📄 Licença

Proprietary - Todos os direitos reservados

---

**Status:** ✅ Produção  
**Última Atualização:** 04 de Novembro de 2025  
**Plataforma:** Otimizado para Replit  

**🚀 Economize créditos. Preserve funcionalidades. Export inteligente!**
