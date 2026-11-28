const entradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefas = document.getElementById("listaTarefas");
const prioridadeTarefa = document.getElementById("prioridadeTarefa");
const categoriaTarefa = document.getElementById("categoriaTarefa");
const prazoTarefa = document.getElementById("prazoTarefa");
const totalTarefas = document.getElementById("totalTarefas");
const tarefasConcluidas = document.getElementById("tarefasConcluidas");
const tarefasPendentes = document.getElementById("tarefasPendentes");

function atualizarResumo() {

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida;
    }).length;

    const pendentes = total - concluidas;

    totalTarefas.textContent = total;
    tarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;

}

function atualizarLista() {

    listaTarefas.innerHTML = "";
    atualizarResumo();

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

        const categoria = document.createElement("span");

        categoria.className = `categoria categoria-${tarefa.categoria}`;

        const nomesCategoria = {
            geral: "Geral",
            estudos: "Estudos",
            projetos: "Projetos",
            pessoal: "Pessoal"
        };

        categoria.textContent = nomesCategoria[tarefa.categoria];

        const prazo = document.createElement("span");

        if (tarefa.prazo !== "") {

            const data = new Date(tarefa.prazo + "T12:00:00");

            const dataFormatada = data.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            prazo.textContent = `Até ${dataFormatada}`;
            prazo.className = "prazo-tarefa";
        }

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
        item.appendChild(categoria);
        item.appendChild(prazo);
        item.appendChild(botaoExcluir);

        listaTarefas.appendChild(item);

    });

}

// Cadastro de tarefas
botaoAdicionar.addEventListener("click", function() {

    const descricao = entradaTarefa.value;

    const prioridade = prioridadeTarefa.value;

    const categoria = categoriaTarefa.value;

    const prazo = prazoTarefa.value;

    const sucesso = adicionarTarefa(descricao, prioridade, categoria, prazo);

    if (sucesso) {

        atualizarLista();

        entradaTarefa.value = "";
        prazoTarefa.value = "";

    } else {

        alert("Digite uma tarefa válida!");

    }

});

carregarTarefas();
atualizarLista();


