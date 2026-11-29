function salvarTarefas() {
    localStorage.setItem("tdls_tarefas", JSON.stringify(tarefas));
    localStorage.setItem("tdls_tarefasConcluidas", JSON.stringify(tarefasConcluidas));
    localStorage.setItem("tdls_tarefasExcluidas", JSON.stringify(tarefasExcluidas));
}

function carregarTarefas() {
    const dadosTarefas = localStorage.getItem("tdls_tarefas");
    const dadosConcluidas = localStorage.getItem("tdls_tarefasConcluidas");
    const dadosExcluidas = localStorage.getItem("tdls_tarefasExcluidas");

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