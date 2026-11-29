function salvarTarefas() {
    localStorage.setItem("tdls_tarefas", JSON.stringify(tarefas));
    localStorage.setItem("tdls_tarefasConcluidas", JSON.stringify(tarefasConcluidas));
    localStorage.setItem("tdls_tarefasExcluidas", JSON.stringify(tarefasExcluidas));
    localStorage.setItem("tdls_categorias", JSON.stringify(categorias));
}

function carregarTarefas() {
    const dadosTarefas = localStorage.getItem("tdls_tarefas");
    const dadosConcluidas = localStorage.getItem("tdls_tarefasConcluidas");
    const dadosExcluidas = localStorage.getItem("tdls_tarefasExcluidas");
    const dadosCategorias = localStorage.getItem("tdls_categorias");

    if (dadosTarefas) {
        tarefas = JSON.parse(dadosTarefas);
    }

    if (dadosConcluidas) {
        tarefasConcluidas = JSON.parse(dadosConcluidas);
    }

    if (dadosExcluidas) {
        tarefasExcluidas = JSON.parse(dadosExcluidas);
    }
    
    if (dadosCategorias) {
    categorias = JSON.parse(dadosCategorias);
}
}