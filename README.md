# 📋 Lista de Tarefas - Aplicação Full Stack

Uma aplicação simples e educacional de lista de tarefas para aprender **JavaScript, Node.js, Prisma ORM e Supabase (PostgreSQL)**.

## 🎯 Objetivos de Aprendizado

✅ Conectar com banco de dados PostgreSQL via Supabase  
✅ Usar Prisma como ORM para modelagem e queries  
✅ Implementar operações CRUD (Create, Read, Update, Delete)  
✅ Criar API REST com Express.js  
✅ Consumir API no frontend com Fetch API  
✅ Arquitetura separada em Frontend e Backend  

## 📁 Estrutura do Projeto

```
Lista-tarefas/
├── backend/                      # Servidor Node.js
│   ├── src/
│   │   ├── server.js            # Arquivo principal do servidor
│   │   ├── controllers/
│   │   │   └── tarefaController.js  # Lógica do CRUD
│   │   └── routes/
│   │       └── tarefasRouter.js     # Definição das rotas
│   ├── prisma/
│   │   └── schema.prisma        # Modelo de dados
│   ├── .env.example             # Variáveis de ambiente (exemplo)
│   ├── .gitignore
│   └── package.json             # Dependências
│
└── frontend/                     # Interface web
    ├── index.html               # Estrutura HTML
    ├── css/
    │   └── style.css            # Estilos
    └── js/
        └── app.js               # Lógica JavaScript
```

## 🚀 Como Configurar

### 1️⃣ Preparar o Banco de Dados (Supabase)

1. Acesse [supabase.com](https://supabase.com)
2. Crie uma conta e um novo projeto
3. Copie a **Connection String** do projeto
4. Formato esperado:
   ```
   postgresql://user:password@host:port/database?sslmode=require
   ```

### 2️⃣ Configurar o Backend

1. **Abrir terminal e navegar para a pasta `backend`:**
   ```bash
   cd backend
   ```

2. **Instalar dependências:**
   ```bash
   npm install
   ```

3. **Criar arquivo `.env` (copiar do `.env.example`):**
   ```bash
   cp .env.example .env
   ```

4. **Editar `.env` com sua Connection String:**
   ```
   DATABASE_URL="postgresql://seu_usuario:sua_senha@seu_host:5432/seu_banco?sslmode=require"
   PORT=3000
   NODE_ENV=development
   ```

5. **Rodar Prisma para criar as tabelas:**
   ```bash
   npm run prisma:migrate
   ```
   - Isso vai criar a tabela `tarefas` no seu banco

6. **Iniciar o servidor:**
   ```bash
   npm run dev
   ```
   - Você verá: `✓ Servidor rodando na porta 3000`

### 3️⃣ Testar o Frontend

1. **Abrir arquivo no navegador:**
   - Clique duplo em `frontend/index.html`
   - Ou use Live Server (extensão VS Code)

2. **Começar a usar:**
   - Digite o título da tarefa
   - Clique em "Adicionar"
   - Marque como concluída
   - Delete se necessário

## 📚 Conceitos-Chave

### Backend (Node.js + Express)

**Server.js** - Configuração principal:
- Middleware CORS para comunicação frontend-backend
- Middleware para parsing JSON
- Definição de rotas
- Listening na porta 3000

**Controllers** - Lógica de negócio:
- `listarTarefas()` - GET: retorna todas as tarefas
- `criarTarefa()` - POST: cria nova tarefa
- `obterTarefa()` - GET: busca por ID
- `atualizarTarefa()` - PUT: edita uma tarefa
- `deletarTarefa()` - DELETE: remove uma tarefa

**Routes** - Mapeamento de URLs:
```
GET    /api/tarefas      → listar todas
POST   /api/tarefas      → criar
GET    /api/tarefas/:id  → obter uma
PUT    /api/tarefas/:id  → atualizar
DELETE /api/tarefas/:id  → deletar
```

### Banco de Dados (Prisma + PostgreSQL)

**Schema.prisma** - Define o modelo Tarefa:
```prisma
model Tarefa {
  id            Int       @id @default(autoincrement())
  titulo        String
  descricao     String?
  concluida     Boolean   @default(false)
  criadoEm      DateTime  @default(now())
  atualizadoEm  DateTime  @updatedAt
}
```

**Prisma Cliente** - Usamos para queries:
```javascript
// Criar
await prisma.tarefa.create({ data: {...} })

// Listar
await prisma.tarefa.findMany()

// Buscar uma
await prisma.tarefa.findUnique({ where: {id} })

// Atualizar
await prisma.tarefa.update({ where: {id}, data: {...} })

// Deletar
await prisma.tarefa.delete({ where: {id} })
```

### Frontend (JavaScript Vanilla)

**Fetch API** - Comunicação com backend:
```javascript
// GET
fetch('http://localhost:3000/api/tarefas')

// POST
fetch('http://localhost:3000/api/tarefas', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({titulo, descricao})
})
```

**DOM Manipulation** - Atualizar interface:
```javascript
document.getElementById('elemento')
element.addEventListener('click', funcao)
element.innerHTML = '<p>Novo conteúdo</p>'
```

## 🎓 Tarefas de Aprendizado

- [ ] Explore o banco de dados com `npm run prisma:studio`
- [ ] Adicione um filtro por data de criação
- [ ] Implemente busca por título
- [ ] Adicione validação de campos no frontend
- [ ] Implemente temas (claro/escuro)
- [ ] Adicione autenticação de usuário
- [ ] Implemente categorias de tarefas
- [ ] Adicione paginação na lista

## 🐛 Solução de Problemas

**"Cannot find module '@prisma/client'"**
```bash
npm run prisma:generate
npm install @prisma/client
```

**"ECONNREFUSED 127.0.0.1:3000"**
- Certifique-se de que o backend está rodando: `npm run dev`

**"DATABASE_URL is missing"**
- Verifique se o arquivo `.env` existe e tem a CONNECTION STRING correta

**Página não carrega dados**
- Abra DevTools (F12) → Console
- Verifique se há erros de CORS ou conexão
- Confirme que o servidor está rodando em `localhost:3000`

## 📖 Recursos Úteis

- [Documentação Express.js](https://expressjs.com/)
- [Documentação Prisma](https://www.prisma.io/docs/)
- [Documentação Supabase](https://supabase.com/docs)
- [Fetch API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 💡 Dicas de Estudo

1. **Backend primeiro**: Sempre teste as rotas com Postman/Thunder Client antes de usar no frontend
2. **Console do navegador**: Use `console.log()` para debugar
3. **Prisma Studio**: Execute `npm run prisma:studio` para ver dados em tempo real
4. **Insomnia/Postman**: Ferramentas incríveis para testar APIs

## 📝 Notas

- O CORS está configurado para aceitar conexões de qualquer origem (apenas para desenvolvimento)
- Para produção, configure CORS adequadamente
- Sempre valide dados no backend, nunca confie apenas no frontend

---

**Desenvolvido praticando!** 🚀

