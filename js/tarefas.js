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

    tarefas.splice(indice, 1);
    salvarTarefas();

}


function ordenarTarefas() {

    const ordem = {
        alta: 1,
        media: 2,
        baixa: 3
    };

    tarefas.sort(function(a, b) {

        return ordem[a.prioridade] - ordem[b.prioridade];

    });

}

