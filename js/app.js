const entradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefas = document.getElementById("listaTarefas");
const prioridadeTarefa = document.getElementById("prioridadeTarefa");

function atualizarLista() {

    listaTarefas.innerHTML = "";

    ordenarTarefas();

    tarefas.forEach(function(tarefa, indice) {

        const item = document.createElement("li");

        const texto = document.createElement("span");

        texto.textContent = tarefa.descricao;

        const prioridade = document.createElement("span");

        prioridade.className = `prioridade prioridade-${tarefa.prioridade}`;

        const nomesPrioridade = {
            alta: "Alta",
            media: "Média",
            baixa: "Baixa"
        };

        prioridade.textContent = nomesPrioridade[tarefa.prioridade];

        texto.className = "descricao-tarefa";

        // Checkbox para concluir
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {

            concluirTarefa(indice);

            atualizarLista();

        });

        // Botão para excluir
        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", function() {

            excluirTarefa(indice);

            atualizarLista();

        });

        // Aplicando estilo quando concluída
        if (tarefa.concluida) {

            texto.style.textDecoration = "line-through";

        }

        item.appendChild(checkbox);
        item.appendChild(texto);
        item.appendChild(prioridade);
        item.appendChild(botaoExcluir);

        listaTarefas.appendChild(item);

    });

}

// Cadastro de tarefas
botaoAdicionar.addEventListener("click", function() {

    const descricao = entradaTarefa.value;

    const prioridade = prioridadeTarefa.value;

    const sucesso = adicionarTarefa(descricao, prioridade);

    if (sucesso) {

        atualizarLista();

        entradaTarefa.value = "";

    } else {

        alert("Digite uma tarefa válida!");

    }

});


