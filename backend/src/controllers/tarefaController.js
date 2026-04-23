import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET: Listar todas as tarefas
export const listarTarefas = async (req, res) => {
  try {
    const tarefas = await prisma.tarefa.findMany({
      orderBy: {
        criadoEm: 'desc'
      }
    });
    
    res.json({
      sucesso: true,
      total: tarefas.length,
      dados: tarefas
    });
  } catch (erro) {
    console.error('Erro ao listar tarefas:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar tarefas',
      erro: erro.message
    });
  }
};

// POST: Criar nova tarefa
export const criarTarefa = async (req, res) => {
  try {
    const { titulo, descricao } = req.body;

    // Validação
    if (!titulo || titulo.trim() === '') {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Título é obrigatório'
      });
    }

    const novaTarefa = await prisma.tarefa.create({
      data: {
        titulo: titulo.trim(),
        descricao: descricao?.trim() || null
      }
    });

    res.status(201).json({
      sucesso: true,
      mensagem: 'Tarefa criada com sucesso',
      dados: novaTarefa
    });
  } catch (erro) {
    console.error('Erro ao criar tarefa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar tarefa',
      erro: erro.message
    });
  }
};

// GET: Obter uma tarefa por ID
export const obterTarefa = async (req, res) => {
  try {
    const { id } = req.params;

    const tarefa = await prisma.tarefa.findUnique({
      where: {
        id: parseInt(id)
      }
    });

    if (!tarefa) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Tarefa não encontrada'
      });
    }

    res.json({
      sucesso: true,
      dados: tarefa
    });
  } catch (erro) {
    console.error('Erro ao obter tarefa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao obter tarefa',
      erro: erro.message
    });
  }
};

// PUT: Atualizar uma tarefa
export const atualizarTarefa = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descricao, concluida } = req.body;

    // Validação
    if (titulo !== undefined && (titulo === '' || titulo.trim() === '')) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Título não pode estar vazio'
      });
    }

    const tarefaAtualizada = await prisma.tarefa.update({
      where: {
        id: parseInt(id)
      },
      data: {
        ...(titulo && { titulo: titulo.trim() }),
        ...(descricao !== undefined && { descricao: descricao?.trim() || null }),
        ...(concluida !== undefined && { concluida })
      }
    });

    res.json({
      sucesso: true,
      mensagem: 'Tarefa atualizada com sucesso',
      dados: tarefaAtualizada
    });
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Tarefa não encontrada'
      });
    }
    console.error('Erro ao atualizar tarefa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao atualizar tarefa',
      erro: erro.message
    });
  }
};

// DELETE: Deletar uma tarefa
export const deletarTarefa = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.tarefa.delete({
      where: {
        id: parseInt(id)
      }
    });

    res.json({
      sucesso: true,
      mensagem: 'Tarefa deletada com sucesso'
    });
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Tarefa não encontrada'
      });
    }
    console.error('Erro ao deletar tarefa:', erro);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao deletar tarefa',
      erro: erro.message
    });
  }
};
