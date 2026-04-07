// ==========================================
// 1. LÓGICA DE AUTENTICAÇÃO (Login)
// ==========================================
const formLogin = document.getElementById('formLogin');

if (formLogin) {
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault(); // Evita o recarregamento da página

        const user = document.getElementById('usuario').value;
        const pass = document.getElementById('senha').value;

        if (user === 'admin' && pass === '123') {
            window.location.href = 'dashboard.html'; // Redireciona
        } else {
            document.getElementById('erro').style.display = 'block'; // Mostra erro
        }
    });
}

// ==========================================
// 2. LÓGICA DE CADASTRO DE PRODUTO
// ==========================================
const formCadastro = document.getElementById('formCadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', function(event) {
        event.preventDefault();

        // Busca o estoque salvo ou cria um array vazio
        let produtos = JSON.parse(localStorage.getItem('estoque')) || [];

        // Monta o objeto do produto
        const novoProduto = {
            nome: document.getElementById('nome').value,
            categoria: document.getElementById('categoria').value,
            unidade: document.getElementById('unidade').value,
            quantidade: parseInt(document.getElementById('quantidade').value),
            validade: document.getElementById('validade').value,
            aplicacao: document.getElementById('aplicacao').value
        };

        // Adiciona e salva no navegador
        produtos.push(novoProduto);
        localStorage.setItem('estoque', JSON.stringify(produtos));

        alert('Produto cadastrado com sucesso!');
        formCadastro.reset(); // Limpa o formulário
    });
}

// ==========================================
// 3. LÓGICA DE GESTÃO DE ESTOQUE
// ==========================================
const tabelaCorpo = document.getElementById('tabelaCorpo');

if (tabelaCorpo) {
    // Função global para adicionar ou remover itens
    window.alterarQtd = function(index, valor) {
        let produtos = JSON.parse(localStorage.getItem('estoque')) || [];
        
        produtos[index].quantidade += valor;

        // Impede estoque negativo
        if (produtos[index].quantidade < 0) {
            produtos[index].quantidade = 0;
        }

        localStorage.setItem('estoque', JSON.stringify(produtos));
        carregarTabela(); // Atualiza a tela
    };

    // Função para desenhar a tabela
    function carregarTabela() {
        let produtos = JSON.parse(localStorage.getItem('estoque')) || [];
        tabelaCorpo.innerHTML = ''; // Limpa a tabela

        produtos.forEach((produto, index) => {
            // Inteligência DOM: Menor que 5 fica vermelho e negrito
            let estiloAlerta = produto.quantidade < 5 ? 'color: red; font-weight: bold;' : '';

            let tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${produto.nome}</td>
                <td>${produto.categoria}</td>
                <td>${produto.aplicacao}</td>
                <td style="${estiloAlerta}">${produto.quantidade} ${produto.unidade}</td>
                <td>
                    <button style="background: #28a745; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 3px;" onclick="alterarQtd(${index}, 1)"> [ + ] Entrada </button>
                    <button style="background: #dc3545; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 3px;" onclick="alterarQtd(${index}, -1)"> [ - ] Saída </button>
                </td>
            `;
            tabelaCorpo.appendChild(tr);
        });
    }

    // Chama a função ao abrir a página de Gestão
    carregarTabela();
}