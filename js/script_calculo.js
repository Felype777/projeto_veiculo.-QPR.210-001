//FUNÇÃO CALCULAR SEGURO
function calcularSeguro(valorVeiculo){

    return valorVeiculo * 0.10

}


//FUNÇÃO CALCULAR IPVA
function calcularIPVA(valorVeiculo, combustivel, idadeVeiculo){

    if(idadeVeiculo > 20){

        return "Isento"

    }

    switch(combustivel){

        case "gasolina":
            return valorVeiculo * 0.20

        case "etanol":
            return valorVeiculo * 0.15

        case "bicombustivel":
            return valorVeiculo * 0.10

        case "hibrido":
            return valorVeiculo * 0.08

        case "eletrico":
            return valorVeiculo * 0.02

        default:
            return 0

    }

}

export { calcularSeguro, calcularIPVA }