const entradaTarefa = document.getElementById("entradaTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const botaoNovaTarefa = document.getElementById("botaoNovaTarefa");
const modalNovaTarefa = document.getElementById("modalNovaTarefa");
const botaoCancelar = document.getElementById("botaoCancelar");
const listaTarefas = document.getElementById("listaTarefas");
const prioridadeTarefa = document.getElementById("prioridadeTarefa");
const categoriaTarefa = document.getElementById("categoriaTarefa");
const prazoTarefa = document.getElementById("prazoTarefa");
const totalTarefas = document.getElementById("totalTarefas");
const contadorTarefasConcluidas = document.getElementById("tarefasConcluidas");
const tarefasPendentes = document.getElementById("tarefasPendentes");
const botoesNavegacao = document.querySelectorAll(".navegacao[data-filtro]");
const painelInicio = document.getElementById("painelInicio");
const secaoResumo = document.querySelector(".resumo");
const secaoListaTarefas = document.querySelector(".lista-tarefas");
const tituloPagina = document.getElementById("tituloPagina");
const descricaoPagina = document.getElementById("descricaoPagina");
const listaAtrasadas = document.getElementById("listaAtrasadas");
const listaProximosPrazos = document.getElementById("listaProximosPrazos");
const listaAltaPrioridade = document.getElementById("listaAltaPrioridade");
const painelCategorias = document.getElementById("painelCategorias");
const botaoMostrarCategoria = document.getElementById("botaoMostrarCategoria");
const formNovaCategoria = document.getElementById("formNovaCategoria");
const nomeNovaCategoria = document.getElementById("nomeNovaCategoria");
const corNovaCategoria = document.getElementById("corNovaCategoria");
const botaoSalvarCategoria = document.getElementById("botaoSalvarCategoria");
const botaoCancelarCategoria = document.getElementById("botaoCancelarCategoria");
const ordenarPor = document.getElementById("ordenarPor");
const botaoCategorias = document.getElementById("botaoCategorias");
const setaCategorias = document.getElementById("setaCategorias");
const botaoSidebar = document.getElementById("botaoSidebar");
const sidebar = document.querySelector(".sidebar");
const tituloModalTarefa = document.getElementById("tituloModalTarefa");

let filtroSelecionado = "inicio";
let indiceTarefaEmEdicao = null;

botaoCancelarCategoria.addEventListener("click", function() {
    formNovaCategoria.style.display = "none";
    nomeNovaCategoria.value = "";
});

botaoSalvarCategoria.addEventListener("click", function() {

    const nome = nomeNovaCategoria.value.trim();
    const cor = corNovaCategoria.value;
    const categoriaExistente = categorias.some(function(categoria) {
        return categoria.nome.toLowerCase() === nome.toLowerCase();
    });

    if (categoriaExistente) {
        alert("Essa categoria já existe!");
        return;
    }

    if (nome === "") {
        alert("Digite um nome para a categoria!");
        return;
    }

    adicionarCategoria(nome, cor);
    atualizarMenuCategorias();
    atualizarSelectCategorias();

    categoriaTarefa.value = nome;
    nomeNovaCategoria.value = "";
    formNovaCategoria.style.display = "none";

});

botaoMostrarCategoria.addEventListener("click", function() {

    if (formNovaCategoria.style.display === "none") {
        formNovaCategoria.style.display = "flex";
    } else {
        formNovaCategoria.style.display = "none";
    }

});


// Abrir modal
botaoNovaTarefa.addEventListener("click", function() {

    prepararNovaTarefa();

    modalNovaTarefa.style.display = "flex";

});

// Fechar modal
botaoCancelar.addEventListener("click", function() {

    modalNovaTarefa.style.display = "none";

    prepararNovaTarefa();

});

function atualizarResumo() {
    const total = tarefas.length + tarefasConcluidas.length;
    const concluidas = tarefasConcluidas.length;
    const pendentes = tarefas.length;

    totalTarefas.textContent = total;
    contadorTarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;
}

function atualizarTarefasAtrasadas() {
    listaAtrasadas.innerHTML = "";

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const tarefasAtrasadas = tarefas.filter(function(tarefa) {
        if (tarefa.prazo === "") {
            return false;
        }

        const prazo = new Date(tarefa.prazo + "T00:00:00");

        return prazo < hoje;
    });

    if (tarefasAtrasadas.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Nenhuma tarefa atrasada.";
        listaAtrasadas.appendChild(item);
        return;
    }

    tarefasAtrasadas.forEach(function(tarefa) {
        const item = document.createElement("li");

        const dataFormatada = new Date(tarefa.prazo + "T00:00:00")
            .toLocaleDateString("pt-BR");

        item.textContent = `${tarefa.descricao} - Venceu em ${dataFormatada}`;

        listaAtrasadas.appendChild(item);
    });
}

function atualizarProximosPrazos() {
    listaProximosPrazos.innerHTML = "";

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const limite = new Date(hoje);
    limite.setDate(limite.getDate() + 3);

    const tarefasProximas = tarefas.filter(function(tarefa) {
        if (tarefa.prazo === "") {
            return false;
        }

        const prazo = new Date(tarefa.prazo + "T00:00:00");

        return prazo >= hoje && prazo <= limite;
    });

    if (tarefasProximas.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Nenhuma tarefa próxima do vencimento.";
        listaProximosPrazos.appendChild(item);
        return;
    }

    tarefasProximas.forEach(function(tarefa) {
        const item = document.createElement("li");

        const dataFormatada = new Date(tarefa.prazo + "T00:00:00")
            .toLocaleDateString("pt-BR");

        item.textContent = `${tarefa.descricao} - Vence em ${dataFormatada}`;

        listaProximosPrazos.appendChild(item);
    });
}

function atualizarAltaPrioridade() {
    listaAltaPrioridade.innerHTML = "";

    const tarefasPrioritarias = tarefas.filter(function(tarefa) {
        return tarefa.prioridade === "alta";
    });

    if (tarefasPrioritarias.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Nenhuma tarefa prioritária";
        listaAltaPrioridade.appendChild(item);
        return;
    }

    tarefasPrioritarias.forEach(function(tarefa) {
        const item = document.createElement("li");
        item.textContent = tarefa.descricao;

        listaAltaPrioridade.appendChild(item);
    });
}

function abrirEdicaoTarefa(indice, estaConcluida) {

    const lista = estaConcluida ? tarefasConcluidas : tarefas;
    const tarefa = lista[indice];

    indiceTarefaEmEdicao = indice;

    entradaTarefa.value = tarefa.descricao;
    prioridadeTarefa.value = tarefa.prioridade;
    categoriaTarefa.value = tarefa.categoria;
    prazoTarefa.value = tarefa.prazo;

    tituloModalTarefa.textContent = "Editar tarefa";
    botaoAdicionar.textContent = "Salvar alterações";

    modalNovaTarefa.style.display = "flex";
}

function prepararNovaTarefa() {

    indiceTarefaEmEdicao = null;

    tituloModalTarefa.textContent = "Nova tarefa";
    botaoAdicionar.textContent = "Adicionar tarefa";

    entradaTarefa.value = "";
    prioridadeTarefa.value = "media";
    prazoTarefa.value = "";

}

function atualizarLista() {

    listaTarefas.innerHTML = "";
    atualizarResumo();

    ordenarTarefas(ordenarPor.value);

    const estaNoInicio = filtroSelecionado === "inicio";
    const estaGerenciandoCategorias = filtroSelecionado === "gerenciar";
    const titulos = {
    inicio: "Início",
    todas: "Minhas tarefas",
    concluidas: "Tarefas concluídas",
    excluidas: "Lixeira"
    };

    const tituloCategoria = categorias.find(function(categoria) {
        return categoria.nome.toLowerCase() === filtroSelecionado.toLowerCase();
    });

    if (tituloCategoria) {
        titulos[filtroSelecionado] = tituloCategoria.nome;
    }

    tituloPagina.textContent = titulos[filtroSelecionado];

    descricaoPagina.textContent = estaNoInicio
    ? "Acompanhe suas tarefas e organize seu dia."
    : "Organize suas atividades e mantenha o foco.";
    
    painelInicio.style.display = estaNoInicio ? "block" : "none";

    painelCategorias.style.display = estaGerenciandoCategorias ? "block" : "none";

    secaoResumo.style.display = estaNoInicio ? "flex" : "none";

    secaoListaTarefas.style.display =
        estaNoInicio || estaGerenciandoCategorias ? "none" : "block";

    if (estaNoInicio) {
        atualizarTarefasAtrasadas();
        atualizarProximosPrazos();
        atualizarAltaPrioridade();
        return;
    }

    if (estaGerenciandoCategorias) {
        atualizarListaGerenciarCategorias();
        return;
    }

    let tarefasExibidas;

    if (filtroSelecionado === "concluidas") {
        tarefasExibidas = tarefasConcluidas;
    } else if (filtroSelecionado === "excluidas") {
        tarefasExibidas = tarefasExcluidas;
    } else {
        tarefasExibidas = tarefas;
    }

    const tarefasFiltradas = tarefasExibidas
        .map(function(tarefa, indice) {
            return {
                tarefa: tarefa,
                indiceOriginal: indice
            };
        })
    .filter(function(item) {
        if (
            filtroSelecionado === "todas" ||
            filtroSelecionado === "concluidas" ||
            filtroSelecionado === "excluidas"
        ) {
            return true;
        }

        return item.tarefa.categoria.toLowerCase() === filtroSelecionado.toLowerCase();
    });

    tarefasFiltradas.forEach(function(item) {

        const tarefa = item.tarefa;
        const indice = item.indiceOriginal;

        const estaConcluida = filtroSelecionado === "concluidas";
        const arrayTarefas = estaConcluida ? tarefasConcluidas : tarefas;

        const elementoLista = document.createElement("li");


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

        categoria.textContent = tarefa.categoria;

        
        const prazo = document.createElement("span");

        if (tarefa.prazo !== "") {

            const data = new Date(tarefa.prazo + "T00:00:00");

            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);

            const diferenca = Math.round(
                (data - hoje) / (1000 * 60 * 60 * 24)
            );

            const dataFormatada = data.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            prazo.className = "prazo-tarefa";

            if (diferenca < 0) {
                prazo.textContent = `Atrasada • ${dataFormatada}`;
                prazo.classList.add("prazo-atrasado");

            } else if (diferenca === 0) {
                prazo.textContent = `Vence hoje • ${dataFormatada}`;
                prazo.classList.add("prazo-hoje");

            } else if (diferenca <= 3) {
                prazo.textContent = `Próxima • ${dataFormatada}`;
                prazo.classList.add("prazo-proximo");

            } else {
                prazo.textContent = `Até ${dataFormatada}`;
            }
        }


        // Checkbox para concluir
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {
            if (estaConcluida) {
                restaurarTarefaConcluida(indice);
            } else {
                concluirTarefa(indice);
            }

            atualizarLista();
        });

        // Botão para editar
        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "✏️";
        botaoEditar.className = "botao-editar";

        botaoEditar.addEventListener("click", function() {
            abrirEdicaoTarefa(indice, estaConcluida);
        });

        // Botão para excluir
        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "X";
        botaoExcluir.className = "botao-excluir";

        botaoExcluir.addEventListener("click", function() {
            if (estaConcluida) {
                excluirTarefaConcluida(indice);
            } else {
                excluirTarefa(indice);
            }

            atualizarLista();
        });

        // Botão para restaurar
        const botaoRestaurar = document.createElement("button");

        botaoRestaurar.textContent = "Restaurar";
        botaoRestaurar.className = "botao-restaurar";

        botaoRestaurar.addEventListener("click", function() {
            restaurarTarefaExcluida(indice);
            atualizarLista();
        });
        
        const botaoExcluirDefinitivamente = document.createElement("button");

        botaoExcluirDefinitivamente.textContent = "Excluir definitivamente";
        botaoExcluirDefinitivamente.className = "botao-excluir-definitivamente";

        botaoExcluirDefinitivamente.addEventListener("click", function() {
            excluirPermanentemente(indice);
            atualizarLista();
        });

        // Aplicando estilo quando concluída
        if (tarefa.concluida) {

            texto.style.textDecoration = "line-through";

        }

        if (filtroSelecionado !== "excluidas") {
            elementoLista.appendChild(checkbox);
        }
        elementoLista.appendChild(texto);
        elementoLista.appendChild(prioridade);
        elementoLista.appendChild(categoria);
        elementoLista.appendChild(prazo);
        if (filtroSelecionado === "excluidas") {
            elementoLista.appendChild(botaoRestaurar);
            elementoLista.appendChild(botaoExcluirDefinitivamente);
        } else {
            elementoLista.appendChild(botaoEditar);
            elementoLista.appendChild(botaoExcluir);
        }

        listaTarefas.appendChild(elementoLista);

    });

}

// Cadastro de tarefas
botaoAdicionar.addEventListener("click", function() {

    const descricao = entradaTarefa.value;
    const prioridade = prioridadeTarefa.value;
    const categoria = categoriaTarefa.value;
    const prazo = prazoTarefa.value;

    const estavaEditando = indiceTarefaEmEdicao !== null;

    let sucesso;

    if (estavaEditando) {

        sucesso = editarTarefa(
            indiceTarefaEmEdicao,
            descricao,
            prioridade,
            categoria,
            prazo,
            filtroSelecionado === "concluidas"
        );

    } else {

        sucesso = adicionarTarefa(
            descricao,
            prioridade,
            categoria,
            prazo
        );

    }

    if (sucesso) {

        modalNovaTarefa.style.display = "none";

        if (!estavaEditando) {

            filtroSelecionado = "todas";

            botoesNavegacao.forEach(function(botao) {
                botao.classList.remove("ativo");
            });

            document.querySelector('[data-filtro="todas"]').classList.add("ativo");

        }

        indiceTarefaEmEdicao = null;

        tituloModalTarefa.textContent = "Nova tarefa";
        botaoAdicionar.textContent = "Adicionar tarefa";

        entradaTarefa.value = "";
        prazoTarefa.value = "";

        atualizarLista();

    }

});

carregarTarefas();
limparTarefasConcluidas();
limparTarefasExcluidas();

atualizarMenuCategorias();
atualizarSelectCategorias();
atualizarLista();

botoesNavegacao.forEach(function(botao) {

    botao.addEventListener("click", function() {

        filtroSelecionado = botao.dataset.filtro;

        document.querySelectorAll(".navegacao[data-filtro]").forEach(function(botao) {
            botao.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        atualizarLista();

    });

});

ordenarPor.addEventListener("change", function() {
    atualizarLista();
});

botaoCategorias.addEventListener("click", function() {

    const listaCategorias = document.getElementById("listaCategorias");

    listaCategorias.hidden = !listaCategorias.hidden;

    if (listaCategorias.hidden) {
        setaCategorias.textContent = "›";
    } else {
        setaCategorias.textContent = "⌄";
    }

});

botaoSidebar.addEventListener("click", function() {
    sidebar.classList.toggle("recolhida");
});
