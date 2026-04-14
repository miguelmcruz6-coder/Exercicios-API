// NÍVEL 1
// Faça um fetch na API: https://jsonplaceholder.typicode.com/users

// Mostre na tela: nome e email
// Faça um fetch na API: https://jsonplaceholder.typicode.com/posts

// Mostre apenas os 5 primeiros: título e corpo
// Crie um botão "Carregar usuários"
// Ao clicar: faça o fetch e mostre os nomes na tela

// NÍVEL 2

// Crie um input para digitar um ID
// Faça um fetch: https://jsonplaceholder.typicode.com/users/ID
// OBS: o "ID" no link é um número de id para colocar no link

// Mostre: nome e telefone
// Liste usuários na tela
// Ao clicar em um usuário, mostrar abaixo: email, telefone e empresa
// Busque posts na API
// Crie um input de texto
// Filtre os posts em tempo real pelo título

// NÍVEL 3

// Busque usuários
// Crie um card para cada usuário com: nome, email e cidade
// Antes do fetch, mostrar "Carregando..."
// Depois do fetch, remover mensagem e mostrar dados
// Faça um fetch com erro (URL errada)
// Use try/catch
// Mostre "Erro ao carregar dados"

// NÍVEL 4

// Busque posts
// Crie um input de busca
// Mostre apenas posts que contenham o texto digitado
// Crie um input de CEP
// Use a API: https://viacep.com.br/ws/CEP/json/

// Mostre: rua, bairro e cidade
// Crie um formulário com nome e email
// Envie para: https://jsonplaceholder.typicode.com/users

// Mostre a resposta no console

// DESAFIO FINAL

// Crie um sistema completo com:
// lista de usuários
// clique mostra detalhes
// campo de busca
// loading
// tratamento de erro

////////////////////////////////////////////////////////////////////////////////////////////////

const btnUsuarios = document.getElementById("btn-usuarios")
const licao1 = document.getElementById("licao1")

btnUsuarios.addEventListener("click", carregarUsuarios)

async function carregarUsuarios(){
    licao1.innerHTML =`
    <h2 id="nome"></h2>
    <div id="posts"></div>
    `
    const nome = document.getElementById("nome")
    let posts = document.getElementById("posts")

    let rPosts = await fetch("https://jsonplaceholder.typicode.com/posts")
    let rNomes = await fetch("https://jsonplaceholder.typicode.com/users")
    let dNomes = await rNomes.json()
    let postes = await rPosts.json()

    nome.innerHTML = `
    <div>
        <h2>Nome: ${dNomes[0].name} | Email: ${dNomes[0].email}</h2>
    </div>
    `
    for(let i = 0; i < 5; i++){
        const h3 = document.createElement("h3")
        h3.innerHTML = `Título: ${postes[i].title} <br> Post: ${postes[i].body}`
        posts.appendChild(h3)
    }
}

////////////////////////////////////////////////////////////////

const idBtn = document.getElementById("idBtn")










