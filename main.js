
////////////////////////////////////////////////////////////////////////////////////////////////

// NÍVEL 1

const btnUsuarios = document.getElementById("btn-usuarios")
const licao1 = document.getElementById("licao1")

btnUsuarios.addEventListener("click", carregar5Usuarios)

async function carregar5Usuarios(){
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

// NÍVEL 2

const idBtn = document.getElementById("idBtn")
const usuarioDetalhes = document.getElementById("usuario-detalhes")

idBtn.addEventListener("click", carregarId)

async function carregarId(){
    usuarioDetalhes.innerHTML = ""
    const id = document.getElementById("idInput").value
    let rId = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const dId = await rId.json()
    usuarioDetalhes.innerHTML = `
    <br>
    <li class="usuario">
        <span class="nome" style="cursor: pointer;">
            Nome: ${dId.name}
        </span>
        <div class="detalhes" style="display: none;">
            <p>Email: ${dId.email}</p>
            <p>Telefone: ${dId.phone}</p>
            <p>Empresa: ${dId.company.name}</p>
        </div>
    </li>
    `;
    const nome = document.querySelector(".nome")
    nome.addEventListener("click", mostrarDetalhes)
}

function mostrarDetalhes(event) {
    const nome = event.target
    const detalhes = nome.parentElement.querySelector(".detalhes")

    if (detalhes.style.display === "none") {
        detalhes.style.display = "block"
    } else {
        detalhes.style.display = "none"
    }
}

////////////////////////////////////////////////////////////////

// NÍVEL 3

const cartaoBtn = document.getElementById("cartaoBtn")
const cartoes = document.getElementById("cartoes")
let numeroDeCartoes = 0

cartaoBtn.addEventListener("click", carregarCartao)

async function carregarCartao(){
    numeroDeCartoes++
    if (numeroDeCartoes > 10) {
        cartoes.innerHTML = "<p>Limite de cartões atingido. Por favor, recarregue a página.</p>"
        return
    }
    cartoes.innerHTML += `
    <br>
    <div class="cartao" id="cartao-${numeroDeCartoes}">
        <p>Carregando...</p>
    </div>
    `;
    try{
        const id = document.getElementById("cartaoInput").value
        let rId = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        const dId = await rId.json()
        
        const cartao = document.getElementById(`cartao-${numeroDeCartoes}`)
        cartao.innerHTML = `
        <h3>Nome: ${dId.name}</h3>
        <p>Email: ${dId.email}</p>
        <p>Cidade: ${dId.address.city}</p>
    `} catch (error) {
        const cartao = document.getElementById(`cartao-${numeroDeCartoes}`)
        cartao.innerHTML = "<p>Erro ao carregar dados</p>"
    }
    
}

////////////////////////////////////////////////////////////////

// NÍVEL 4

const cepBtn = document.getElementById("cepBtn")
const enviarBtn = document.getElementById("enviarBtn")

cepBtn.addEventListener("click", buscarCep)
enviarBtn.addEventListener("click", enviarFormulario)

async function buscarCep(){
    const cep = document.getElementById("cepInput").value
    const rCEP = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const dCEP = await rCEP.json()
    const cepDetalhes = document.getElementById("cep-detalhes")
    try {
        cepDetalhes.innerHTML = `
        <p>Rua: ${dCEP.logradouro}</p>
        <p>Bairro: ${dCEP.bairro}</p>
        <p>Cidade: ${dCEP.localidade}</p>
        `
    } catch (error) {
        cepDetalhes.innerHTML = "<p>CEP não encontrado. Por favor, tente novamente.</p>"
    }
    console.log(dCEP)
}

async function enviarFormulario(){
    const nomeInput = document.getElementById("nomeInput").value
    const emailInput = document.getElementById("emailInput").value
    const payload = {
        name: nomeInput,
        email: emailInput
    }

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Erro ao enviar formulário:", error);
        console.log("Erro ao enviar formulário:", error)
    }
}

////////////////////////////////////////////////////////////////

// DESAFIO FINAL

const carregarBtn = document.getElementById("carregarBtn")
const esconderBtn = document.getElementById("esconderBtn")
const lista = document.getElementById("listaUsuarios")
const estatos = document.getElementById("estatos")
const busca = document.getElementById("busca")

let usuarios = []

carregarBtn.addEventListener("click", carregarUsuarios)
esconderBtn.addEventListener("click", esconderUsuarios)

async function carregarUsuarios() {
    estatos.innerHTML = "Carregando..."

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await res.json()

        usuarios = data
        estatos.innerHTML = ""

        mostrarUsuarios(usuarios)

    } catch (erro) {
        estatos.innerHTML = "Erro ao carregar dados"
    }
}
async function esconderUsuarios() {
    estatos.innerHTML = ""
    lista.innerHTML = ""
}

function mostrarUsuarios(listaUsuarios) {
    lista.innerHTML = ""
    lista.style.listStyle = "none"

    listaUsuarios.forEach(user => {
        const li = document.createElement("li")

        li.innerHTML = `
            <strong class="nome" style="cursor:pointer;">
                ${user.name}
            </strong>
            <div class="detalhes" style="display:none;">
                <p>Email: ${user.email}</p>
                <p>Telefone: ${user.phone}</p>
                <p>Empresa: ${user.company.name}</p>
            </div>
        `

        li.querySelector(".nome").addEventListener("click", () => {
            const detalhes = li.querySelector(".detalhes")

            detalhes.style.display =
                detalhes.style.display === "none" ? "block" : "none"
        })

        lista.appendChild(li)
    })
}

busca.addEventListener("input", () => {
    const texto = busca.value.toLowerCase()

    const filtrados = usuarios.filter(user =>
        user.name.toLowerCase().includes(texto)
    )

    mostrarUsuarios(filtrados)
})
