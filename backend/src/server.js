import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tarefasRouter from './routes/tarefasRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/tarefas', tarefasRouter);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'Servidor rodando!',
    versao: '1.0.0'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✓ Servidor rodando na porta ${PORT}`);
  console.log(`✓ Endpoint: http://localhost:${PORT}/api/tarefas`);
});
