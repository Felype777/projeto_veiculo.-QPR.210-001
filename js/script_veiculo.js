import { calcularSeguro, calcularIPVA } from "./script_calculo.js"


const form = document.querySelector('#formVeiculo')

const listaVeiculos = document.querySelector('#listaVeiculos')

const inputModelo = document.querySelector('#modelo')
const inputMarca = document.querySelector('#marca')
const inputPlaca = document.querySelector('#placa')
const inputAno = document.querySelector('#ano')
const inputValor = document.querySelector('#valor')


form.addEventListener('submit',(evt)=>{

    evt.preventDefault()

    let modelo = inputModelo.value
    let marca = inputMarca.value
    let placa = inputPlaca.value
    let ano = Number(inputAno.value)
    let valor = Number(inputValor.value)

    let combustivel =
    document.querySelector(
    'input[name="combustivel"]:checked'
    ).value


    let anoAtual = new Date().getFullYear()

    let idadeVeiculo = anoAtual - ano


    let seguro = calcularSeguro(valor)

    let ipva = calcularIPVA(
        valor,
        combustivel,
        idadeVeiculo
    )

    let licenciamento = 150

    let valorFinal

    if(ipva == "Isento"){

        valorFinal =
        valor +
        seguro +
        licenciamento

    }else{

        valorFinal =
        valor +
        seguro +
        ipva +
        licenciamento

    }


    const card =
    document.createElement('div')

    card.classList.add('card')

    card.innerHTML = `

    <h3>${modelo}</h3>

    <p>Marca: ${marca}</p>

    <p>Placa: ${placa}</p>

    <p>Idade: ${idadeVeiculo} anos</p>

    <p>Seguro: R$ ${seguro.toFixed(2)}</p>

    <p>IPVA: ${ipva=="Isento" ? ipva : "R$ "+ipva.toFixed(2)}</p>

    <p>Licenciamento: R$ ${licenciamento.toFixed(2)}</p>

    <p>Valor Final: R$ ${valorFinal.toFixed(2)}</p>

    `

    listaVeiculos.appendChild(card)

    form.reset()

})