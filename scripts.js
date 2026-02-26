//Seleciona os elementos do formulário
const amount = document.getElementById("amount")

//Captura o evento de input para formatar o valor
amount.oninput = () => {
    //Obtém o valor do input e remove os caracteres não numéricos
    let value = amount.value.replace(/\D/g, "")

    //Transformar valor em centavos
    value = Number(value) / 100

    amount.value = formatCurrencyBRL(value)
    
}

//Formatando a moeda
function formatCurrencyBRL(value){
    //Formata valor no padrão BRL
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

    return value
}