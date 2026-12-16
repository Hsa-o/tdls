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
        prazo: prazo,
        dataCriacao: new Date().toISOString()

    };

    tarefas.push(tarefa);
    salvarTarefas();

    return true;
}


function editarTarefa(indice, descricao, prioridade, categoria, prazo, estaConcluida) {

    if (descricao.trim() === "") {
        return false;
    }

    const lista = estaConcluida ? tarefasConcluidas : tarefas;

    if (!lista[indice]) {
        return false;
    }

    lista[indice].descricao = descricao;
    lista[indice].prioridade = prioridade;
    lista[indice].categoria = categoria;
    lista[indice].prazo = prazo;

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

function ordenarTarefas(criterio) {

    const ordemPrioridade = {
        alta: 1,
        media: 2,
        baixa: 3
    };

    tarefas.sort(function(a, b) {

        // Ordenação por prioridade
        if (criterio === "prioridade") {

            return ordemPrioridade[a.prioridade] -
                   ordemPrioridade[b.prioridade];
        }

        // Ordenação por data de criação
        if (criterio === "criacao") {

            const dataA = a.dataCriacao || "";
            const dataB = b.dataCriacao || "";

            // Tarefas sem data de criação ficam no final
            if (dataA === "" && dataB !== "") return 1;
            if (dataA !== "" && dataB === "") return -1;

            // Mais recentes primeiro
            if (dataA !== dataB) {
                return dataB.localeCompare(dataA);
            }

            // Desempate pela prioridade
            return ordemPrioridade[a.prioridade] -
                   ordemPrioridade[b.prioridade];
        }

        // Ordenação por prazo (padrão)
        if (criterio === "prazo") {

            // Tarefas sem prazo ficam no final
            if (a.prazo === "" && b.prazo !== "") return 1;
            if (a.prazo !== "" && b.prazo === "") return -1;

            // Prazo mais próximo primeiro
            if (a.prazo !== b.prazo) {
                return a.prazo.localeCompare(b.prazo);
            }

            // Desempate pela prioridade
            return ordemPrioridade[a.prioridade] -
                   ordemPrioridade[b.prioridade];
        }

        return 0;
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
