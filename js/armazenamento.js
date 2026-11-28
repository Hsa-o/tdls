function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    localStorage.setItem("tarefasConcluidas", JSON.stringify(tarefasConcluidas));
    localStorage.setItem("tarefasExcluidas", JSON.stringify(tarefasExcluidas));
}

function carregarTarefas() {
    const dadosTarefas = localStorage.getItem("tarefas");
    const dadosConcluidas = localStorage.getItem("tarefasConcluidas");
    const dadosExcluidas = localStorage.getItem("tarefasExcluidas");

    if (dadosTarefas) {
        tarefas = JSON.parse(dadosTarefas);
    }

    if (dadosConcluidas) {
        tarefasConcluidas = JSON.parse(dadosConcluidas);
    }

    if (dadosExcluidas) {
        tarefasExcluidas = JSON.parse(dadosExcluidas);
    }
}

function carregarTarefas() {
    const dados = localStorage.getItem("tarefas");

    if (dados) {
        tarefas = JSON.parse(dados);
    }
}