let tarefas = [];

function adicionarTarefa(descricao) {

    if (descricao.trim() === "") {
        return false;
    }

    const tarefa = {
        descricao: descricao,
        concluida: false
    };

    tarefas.push(tarefa);

    return true;
}

function concluirTarefa(indice) {

    tarefas[indice].concluida = !tarefas[indice].concluida;

}

function excluirTarefa(indice) {

    tarefas.splice(indice, 1);

}
