const API_URL = 'http://localhost:3000/api/tarefas';

// Estado da aplicação
let tarefas = [];
let filtroAtual = 'todas';

// Elementos do DOM
const btnAdicionar = document.getElementById('btnAdicionar');
const inputTitulo = document.getElementById('titulo');
const inputDescricao = document.getElementById('descricao');
const listaTarefas = document.getElementById('listaTarefas');
const mensagemStatus = document.getElementById('mensagemStatus');
const botoesFilterro = document.querySelectorAll('.btn-filtro');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ Aplicação iniciada');
    carregarTarefas();
    configurarEventos();
});

// ======================== CARREGAMENTO DE DADOS ========================

async function carregarTarefas() {
    try {
        console.log('Carregando tarefas...');
        const resposta = await fetch(API_URL);
        
        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status}: ${resposta.statusText}`);
        }

        const dados = await resposta.json();
        tarefas = dados.dados || [];
        console.log(`✓ ${tarefas.length} tarefas carregadas`);
        
        atualizarTela();
    } catch (erro) {
        console.error('Erro ao carregar tarefas:', erro);
        mostrarErro('Erro ao carregar tarefas. Verifique a conexão com o servidor.');
        listaTarefas.innerHTML = `
            <div class="vazio">
                <div class="vazio-icone">⚠️</div>
                <p>Erro ao conectar com o servidor.</p>
                <p style="font-size: 0.85em; margin-top: 10px;">Certifique-se de que o backend está rodando em localhost:3000</p>
            </div>
        `;
    }
}

// ======================== CRUD OPERATIONS ========================

async function criarTarefa(titulo, descricao) {
    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                titulo: titulo.trim(),
                descricao: descricao.trim() || null
            })
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.mensagem || 'Erro ao criar tarefa');
        }

        const dados = await resposta.json();
        console.log('✓ Tarefa criada:', dados.dados);
        
        tarefas.unshift(dados.dados);
        atualizarTela();
        mostrarSucesso('Tarefa adicionada com sucesso!');
        
        // Limpar inputs
        inputTitulo.value = '';
        inputDescricao.value = '';
        inputTitulo.focus();
    } catch (erro) {
        console.error('Erro ao criar tarefa:', erro);
        mostrarErro(erro.message);
    }
}

async function atualizarTarefa(id, dados) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.mensagem || 'Erro ao atualizar tarefa');
        }

        const resultado = await resposta.json();
        console.log('✓ Tarefa atualizada:', resultado.dados);
        
        const indice = tarefas.findIndex(t => t.id === id);
        if (indice !== -1) {
            tarefas[indice] = resultado.dados;
        }
        
        atualizarTela();
        mostrarSucesso('Tarefa atualizada com sucesso!');
    } catch (erro) {
        console.error('Erro ao atualizar tarefa:', erro);
        mostrarErro(erro.message);
    }
}

async function deletarTarefa(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.mensagem || 'Erro ao deletar tarefa');
        }

        console.log('✓ Tarefa deletada com ID:', id);
        
        tarefas = tarefas.filter(t => t.id !== id);
        atualizarTela();
        mostrarSucesso('Tarefa deletada com sucesso!');
    } catch (erro) {
        console.error('Erro ao deletar tarefa:', erro);
        mostrarErro(erro.message);
    }
}

// ======================== INTERFACE ========================

function atualizarTela() {
    // Filtrar tarefas
    const tarefasFiltradas = filtrarTarefas();
    
    // Atualizar contadores
    atualizarContadores();
    
    // Renderizar lista
    renderizarTarefas(tarefasFiltradas);
}

function filtrarTarefas() {
    switch (filtroAtual) {
        case 'pendentes':
            return tarefas.filter(t => !t.concluida);
        case 'concluidas':
            return tarefas.filter(t => t.concluida);
        default:
            return tarefas;
    }
}

function renderizarTarefas(tarefasFiltradas) {
    if (tarefasFiltradas.length === 0) {
        listaTarefas.innerHTML = `
            <div class="vazio">
                <div class="vazio-icone">📭</div>
                <p>Nenhuma tarefa ${filtroAtual !== 'todas' ? `${filtroAtual}` : ''}.</p>
                <p style="font-size: 0.85em; margin-top: 10px;">Comece adicionando uma nova tarefa!</p>
            </div>
        `;
        return;
    }

    listaTarefas.innerHTML = tarefasFiltradas.map(tarefa => `
        <div class="tarefa ${tarefa.concluida ? 'concluida' : ''}">
            <input 
                type="checkbox" 
                class="checkbox" 
                ${tarefa.concluida ? 'checked' : ''}
                onchange="toggleConcluida(${tarefa.id}, this.checked)"
                title="Marcar como ${tarefa.concluida ? 'pendente' : 'concluída'}"
            >
            <div class="conteudo-tarefa">
                <h3>${escaparHTML(tarefa.titulo)}</h3>
                ${tarefa.descricao ? `<p>${escaparHTML(tarefa.descricao)}</p>` : ''}
                <div class="data-tarefa">
                    📅 ${formatarData(tarefa.criadoEm)}
                </div>
            </div>
            <div class="acoes">
                <button class="btn-acao btn-deletar" onclick="confirmarDelecao(${tarefa.id})">
                    🗑️ Deletar
                </button>
            </div>
        </div>
    `).join('');
}

function atualizarContadores() {
    const pendentes = tarefas.filter(t => !t.concluida).length;
    const concluidas = tarefas.filter(t => t.concluida).length;

    botoesFilterro.forEach(btn => {
        const filtro = btn.dataset.filtro;
        if (filtro === 'todas') {
            btn.textContent = `Todas (${tarefas.length})`;
        } else if (filtro === 'pendentes') {
            btn.textContent = `Pendentes (${pendentes})`;
        } else if (filtro === 'concluidas') {
            btn.textContent = `Concluídas (${concluidas})`;
        }
    });
}

// ======================== EVENTOS ========================

function configurarEventos() {
    // Botão adicionar
    btnAdicionar.addEventListener('click', () => {
        const titulo = inputTitulo.value.trim();
        
        if (!titulo) {
            mostrarErro('Digite um título para a tarefa!');
            inputTitulo.focus();
            return;
        }
        
        criarTarefa(titulo, inputDescricao.value);
    });

    // Enter para adicionar
    inputTitulo.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnAdicionar.click();
        }
    });

    inputDescricao.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnAdicionar.click();
        }
    });

    // Filtros
    botoesFilterro.forEach(btn => {
        btn.addEventListener('click', () => {
            botoesFilterro.forEach(b => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            filtroAtual = btn.dataset.filtro;
            atualizarTela();
        });
    });
}

function toggleConcluida(id, concluida) {
    atualizarTarefa(id, { concluida });
}

function confirmarDelecao(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (confirm(`Tem certeza que deseja deletar a tarefa "${tarefa.titulo}"?`)) {
        deletarTarefa(id);
    }
}

// ======================== UTILITÁRIOS ========================

function mostrarSucesso(mensagem) {
    mensagemStatus.textContent = `✓ ${mensagem}`;
    mensagemStatus.className = 'mensagem-status sucesso';
    
    setTimeout(() => {
        mensagemStatus.className = 'mensagem-status';
    }, 3000);
}

function mostrarErro(mensagem) {
    mensagemStatus.textContent = `✗ ${mensagem}`;
    mensagemStatus.className = 'mensagem-status erro';
    
    setTimeout(() => {
        mensagemStatus.className = 'mensagem-status';
    }, 3000);
}

function formatarData(dataString) {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escaparHTML(texto) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return texto.replace(/[&<>"']/g, m => map[m]);
}
