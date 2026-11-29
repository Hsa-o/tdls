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

    categorias = categorias.filter(categoria => categoria.id !== id);
    salvarTarefas();

}

function editarCategoria(id, novoNome, novaCor) {

    const categoria = categorias.find(categoria => categoria.id === id);

    if (categoria) {
        categoria.nome = novoNome;
        categoria.cor = novaCor;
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
        botao.textContent = categoria.nome;
        botao.dataset.filtro = categoria.nome;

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

        item.appendChild(indicadorCor);
        item.appendChild(nome);

        lista.appendChild(item);
    });
}