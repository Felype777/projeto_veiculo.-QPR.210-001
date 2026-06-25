import {calcularSeguro, calcularIPVA}
from "./script_calculo.js";

const formulario=document.getElementById("formVeiculo");

const lista=document.getElementById("listaVeiculos");

formulario.addEventListener("submit",(e)=>{

e.preventDefault();

const modelo=
document.getElementById("modelo").value;

const marca=
document.getElementById("marca").value;

const placa=
document.getElementById("placa").value;

const ano=
Number(document.getElementById("ano").value);

const valor=
Number(document.getElementById("valor").value);

const combustivel=
document.querySelector(
'input[name="combustivel"]:checked'
).value;


const anoAtual=
new Date().getFullYear();

const idade=
anoAtual-ano;

const seguro=
calcularSeguro(valor);

const ipva=
calcularIPVA(
valor,
combustivel,
idade
);

let valorFinal;

if(ipva==="Isento"){

valorFinal=
valor+seguro;

}else{

valorFinal=
valor+seguro+ipva;

}


const card=document.createElement("div");

card.classList.add("card");

card.innerHTML=`

<p><strong>Modelo:</strong> ${modelo}</p>

<p><strong>Marca:</strong> ${marca}</p>

<p><strong>Placa:</strong> ${placa}</p>

<p><strong>Idade:</strong> ${idade} anos</p>

<p><strong>Seguro:</strong> R$ ${seguro.toFixed(2)}</p>

<p><strong>IPVA:</strong> ${
ipva==="Isento"
?ipva
:"R$ "+ipva.toFixed(2)
}</p>

<p><strong>Licenciamento:</strong>
R$ 150.00</p>

<p><strong>Valor final:</strong>
R$ ${valorFinal.toFixed(2)}
</p>

`;

lista.appendChild(card);

formulario.reset();

});