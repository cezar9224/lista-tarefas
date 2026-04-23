import express from 'express';
import {
  listarTarefas,
  criarTarefa,
  obterTarefa,
  atualizarTarefa,
  deletarTarefa
} from '../controllers/tarefaController.js';

const router = express.Router();

// CRUD Routes
router.get('/', listarTarefas);           // GET: listar todas
router.post('/', criarTarefa);            // POST: criar nova
router.get('/:id', obterTarefa);          // GET: obter por ID
router.put('/:id', atualizarTarefa);      // PUT: atualizar
router.delete('/:id', deletarTarefa);     // DELETE: deletar

export default router;
