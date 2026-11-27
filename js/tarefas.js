let tarefas = [];

function adicionarTarefa(descricao) {

    if (descricao.trim() === "") {
        return false;
    }

    tarefas.push(descricao);

    return true;
}
