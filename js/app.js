
// Acessando os elementos do HTML
const entradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefas = document.getElementById("listaTarefas");

// Função para mostrar as tarefas na tela
function atualizarLista() {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa) {

        const item = document.createElement("li");

        item.textContent = tarefa;

        listaTarefas.appendChild(item);

    });

}

// Evento do botão
botaoAdicionar.addEventListener("click", function() {

    const descricao = entradaTarefa.value;

    const sucesso = adicionarTarefa(descricao);

    if (sucesso) {

        atualizarLista();

        entradaTarefa.value = "";

    } else {

        alert("Digite uma tarefa válida!");

    }

});
