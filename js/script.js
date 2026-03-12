let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []


function irCardapio(){

window.location = "pages/cardapio.html"

}


function addCarrinho(nome,preco){

let produto = carrinho.find(p=>p.nome===nome)

if(produto){

produto.qtd++

}else{

carrinho.push({nome,preco,qtd:1})

}

salvar()

alert("Produto adicionado!")

}


function alterarQtd(nome,valor){

let produto = carrinho.find(p=>p.nome===nome)

if(!produto) return

produto.qtd+=valor

if(produto.qtd<=0){

carrinho=carrinho.filter(p=>p.nome!==nome)

}

salvar()

}


function salvar(){

localStorage.setItem("carrinho",JSON.stringify(carrinho))

carregar()

}


function carregar(){

let lista=document.getElementById("listaCarrinho")

if(!lista) return

lista.innerHTML=""

let subtotal=0

carrinho.forEach(p=>{

let item=document.createElement("div")

item.classList.add("itemCarrinho")

item.innerHTML=`

<span>${p.nome} (${p.qtd})</span>

<div class="controleQtd">

<button onclick="alterarQtd('${p.nome}',-1)">-</button>

<button onclick="alterarQtd('${p.nome}',1)">+</button>

</div>

`

lista.appendChild(item)

subtotal+=p.preco*p.qtd

})

let entrega=10
let total=subtotal+entrega

let sub=document.getElementById("subtotal")
let tot=document.getElementById("total")

if(sub) sub.innerText="Subtotal: R$ "+subtotal.toFixed(2)
if(tot) tot.innerText="Total: R$ "+total.toFixed(2)

}


function finalizarPedido(){

Swal.fire({
  title: "Pedido realizado!",
  text: "Seu pedido foi enviado para a cozinha.",
  icon: "success"
});

localStorage.removeItem("carrinho")

location.reload()

}

carregar()