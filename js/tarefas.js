let tarefas = [];
let tarefasConcluidas = [];
let tarefasExcluidas = [];

function adicionarTarefa(descricao, prioridade, categoria, prazo) {

    if (descricao.trim() === "") {
        return false;
    }

    const tarefa = {

        descricao: descricao,
        concluida: false,
        prioridade: prioridade,
        categoria: categoria,
        prazo: prazo

    };

    tarefas.push(tarefa);
    salvarTarefas();

    return true;
}

function concluirTarefa(indice) {
    const tarefa = tarefas[indice];
    tarefa.concluida = true;

    tarefa.dataConclusao = new Date().toISOString();

    tarefasConcluidas.push(tarefa);
    tarefas.splice(indice, 1);

    salvarTarefas();
}

function restaurarTarefaConcluida(indice) {
    const tarefa = tarefasConcluidas[indice];

    tarefa.concluida = false;
    delete tarefa.dataConclusao;

    tarefas.push(tarefa);
    tarefasConcluidas.splice(indice, 1);

    salvarTarefas();
}

function excluirTarefa(indice) {
    const tarefa = tarefas[indice];

    tarefa.dataExclusao = new Date().toISOString();

    tarefasExcluidas.push(tarefa);
    tarefas.splice(indice, 1);

    salvarTarefas();
}


function ordenarTarefas() {
    const ordem = { alta: 1, media: 2, baixa: 3 };

    tarefas.sort(function(a, b) {

        // Primeiro: ordenar pela prioridade
        const diferencaPrioridade =
            ordem[a.prioridade] - ordem[b.prioridade];

        if (diferencaPrioridade !== 0) {
            return diferencaPrioridade;
        }

        // Segundo: tarefas com prazo definido vêm primeiro
        if (a.prazo === "" && b.prazo !== "") {
            return 1;
        }

        if (a.prazo !== "" && b.prazo === "") {
            return -1;
        }

        // Se ambas tiverem prazo, ordenar pela data
        return a.prazo.localeCompare(b.prazo);
    });
}

function limparTarefasConcluidas() {
    const agora = new Date();

    tarefasConcluidas = tarefasConcluidas.filter(function(tarefa) {
        const dataConclusao = new Date(tarefa.dataConclusao);
        const diferenca = agora - dataConclusao;

        const trintaDias = 30 * 24 * 60 * 60 * 1000;

        return diferenca < trintaDias;
    });

    salvarTarefas();
}

function limparTarefasExcluidas() {
    const agora = new Date();

    tarefasExcluidas = tarefasExcluidas.filter(function(tarefa) {
        const dataExclusao = new Date(tarefa.dataExclusao);
        const diferenca = agora - dataExclusao;

        const tresDias = 3 * 24 * 60 * 60 * 1000;

        return diferenca < tresDias;
    });

    salvarTarefas();
}

function restaurarTarefaExcluida(indice) {
    const tarefa = tarefasExcluidas[indice];

    delete tarefa.dataExclusao;

    tarefas.push(tarefa);
    tarefasExcluidas.splice(indice, 1);

    salvarTarefas();
}

function excluirTarefaConcluida(indice) {
    const tarefa = tarefasConcluidas[indice];

    tarefa.concluida = false;
    delete tarefa.dataConclusao;
    tarefa.dataExclusao = new Date().toISOString();

    tarefasExcluidas.push(tarefa);
    tarefasConcluidas.splice(indice, 1);

    salvarTarefas();
}

function excluirPermanentemente(indice) {
    tarefasExcluidas.splice(indice, 1);
    salvarTarefas();
}
