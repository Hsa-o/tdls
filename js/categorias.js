let categoriaEmEdicao = null;
// Categorias cadastradas pelo usuário
let categorias = [
    { id: 1, nome: "Geral", cor: "#64748b" },
    { id: 2, nome: "Estudos", cor: "#06b6d4" },
    { id: 3, nome: "Projetos", cor: "#eab308" },
    { id: 4, nome: "Pessoal", cor: "#d946ef" }
];

function adicionarCategoria(nome, cor) {

    const novaCategoria = {
        id: Date.now(),
        nome: nome,
        cor: cor
    };

    categorias.push(novaCategoria);
    salvarTarefas();
}

function excluirCategoria(id) {

    const categoria = categorias.find(function(categoria) {
        return categoria.id === id;
    });

    if (!categoria) {
        return false;
    }

    const nomeCategoria = categoria.nome;

    const possuiTarefas = [tarefas, tarefasConcluidas, tarefasExcluidas]
        .some(function(lista) {
            return lista.some(function(tarefa) {
                return tarefa.categoria === nomeCategoria;
            });
        });

    if (possuiTarefas) {
        alert("Não é possível excluir esta categoria, pois existem tarefas vinculadas a ela.");
        return false;
    }

    categorias = categorias.filter(function(categoria) {
        return categoria.id !== id;
    });

    salvarTarefas();

    return true;
}

function editarCategoria(id, novoNome, novaCor) {

    const categoria = categorias.find(function(categoria) {
        return categoria.id === id;
    });

    if (categoria) {

        const nomeAntigo = categoria.nome;

        categoria.nome = novoNome;
        categoria.cor = novaCor;

        // Atualiza as tarefas que utilizavam a categoria antiga
        [tarefas, tarefasConcluidas, tarefasExcluidas].forEach(function(lista) {

            lista.forEach(function(tarefa) {

                if (tarefa.categoria === nomeAntigo) {
                    tarefa.categoria = novoNome;
                }

            });

        });

    }

    salvarTarefas();
}

function atualizarMenuCategorias() {
    const listaCategorias = document.getElementById("listaCategorias");

    listaCategorias.innerHTML = "";

    categorias.forEach(function(categoria) {
        const item = document.createElement("li");
        const botao = document.createElement("button");

        botao.classList.add("navegacao");
        botao.dataset.filtro = categoria.nome;

        // Indicador da cor da categoria
        const indicador = document.createElement("span");
        indicador.classList.add("indicador-categoria");
        indicador.style.backgroundColor = categoria.cor;

        // Nome da categoria
        const nome = document.createElement("span");
        nome.classList.add("texto-navegacao");
        nome.textContent = categoria.nome;

        // Adiciona os elementos ao botão
        botao.appendChild(indicador);
        botao.appendChild(nome);

        botao.addEventListener("click", function() {
            filtroSelecionado = categoria.nome;

            document.querySelectorAll(".navegacao[data-filtro]").forEach(function(botao) {
                botao.classList.remove("ativo");
            });

            botao.classList.add("ativo");

            atualizarLista();
        });

        item.appendChild(botao);
        listaCategorias.appendChild(item);
    });
}

function atualizarSelectCategorias() {
    const selectCategorias = document.getElementById("categoriaTarefa");

    selectCategorias.innerHTML = "";

    categorias.forEach(function(categoria) {
        const opcao = document.createElement("option");

        opcao.value = categoria.nome;
        opcao.textContent = categoria.nome;

        selectCategorias.appendChild(opcao);
    });
}

function atualizarListaGerenciarCategorias() {
    const lista = document.getElementById("listaGerenciarCategorias");

    lista.innerHTML = "";

    categorias.forEach(function(categoria) {

        const item = document.createElement("div");
        item.classList.add("item-gerenciar-categoria");

        const indicadorCor = document.createElement("span");
        indicadorCor.classList.add("indicador-cor");
        indicadorCor.style.backgroundColor = categoria.cor;

        const nome = document.createElement("span");
        nome.textContent = categoria.nome;

        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.classList.add("botao-editar-categoria");
        botaoEditar.addEventListener("click", function() {

            categoriaEmEdicao = categoria.id;

            document.getElementById("nomeEditarCategoria").value = categoria.nome;
            document.getElementById("corEditarCategoria").value = categoria.cor;

            document.getElementById("modalEditarCategoria").style.display = "flex";

        });

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.classList.add("botao-excluir-categoria");
        botaoExcluir.addEventListener("click", function() {

        const confirmar = confirm(
            `Deseja realmente excluir a categoria "${categoria.nome}"?`
        );

        if (!confirmar) {
            return;
        }

        const excluida = excluirCategoria(categoria.id);

        if (excluida) {
            atualizarMenuCategorias();
            atualizarSelectCategorias();
            atualizarListaGerenciarCategorias();
        }

        });

        const acoes = document.createElement("div");
        acoes.classList.add("acoes-categoria");

        acoes.appendChild(botaoEditar);
        acoes.appendChild(botaoExcluir);

        item.appendChild(indicadorCor);
        item.appendChild(nome);
        item.appendChild(acoes);

        lista.appendChild(item);
    });
}

document.getElementById("botaoSalvarEdicao").addEventListener("click", function() {

    const nome = document.getElementById("nomeEditarCategoria").value.trim();
    const cor = document.getElementById("corEditarCategoria").value;

    if (nome === "") {
        alert("Digite um nome para a categoria!");
        return;
    }

    const categoriaExistente = categorias.some(function(categoria) {
        return categoria.id !== categoriaEmEdicao &&
            categoria.nome.toLowerCase() === nome.toLowerCase();
    });

    if (categoriaExistente) {
        alert("Essa categoria já existe!");
        return;
    }

    editarCategoria(categoriaEmEdicao, nome, cor);

    document.getElementById("modalEditarCategoria").style.display = "none";

    atualizarMenuCategorias();
    atualizarSelectCategorias();
    atualizarListaGerenciarCategorias();

    categoriaEmEdicao = null;

});

document.getElementById("botaoCancelarEdicao").addEventListener("click", function() {

    document.getElementById("modalEditarCategoria").style.display = "none";

    categoriaEmEdicao = null;

});