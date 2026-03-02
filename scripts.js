//Seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expenseQuantity = document.querySelector("aside header p span")
const expenseTotal = document.querySelector("aside header h2")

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

//Captura o evento de submit do formulário para obter os valores
form.onsubmit = (event) => {
    event.preventDefault()

    //Cria um objeto com detalhes na nova despesa
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    //Chama a função que irá adicionar o item na lista
    expenseAdd(newExpense)
}

//Adiciona um novo item na lista
function expenseAdd(newExpense){
    try {
        //Cria o elemento para adicionar na lista
        const expenseItem = document.createElement("li")
        expenseItem.classList.add("expense")

        //Cria o ícone da categoria
        const expenseIcon = document.createElement("img")
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute("alt", newExpense.category_name)

        //Cria info da despesa
        const expenseInfo = document.createElement("div")
        expenseInfo.classList.add("expense-info")

        //Cria o nome da despesa
        const expenseName = document.createElement("strong")
        expenseName.textContent = newExpense.expense

        //Cria a categoria da despesa
        const expenseCategory = document.createElement("span")
        expenseCategory.textContent = newExpense.category_name

        //Adiciona name e category em expenseInfo
        expenseInfo.append(expenseName, expenseCategory)

        //Cria o valor da despesa
        const expenseAmount = document.createElement("span")
        expenseAmount.classList.add("expense-amount")
        //expenseAmount.textContent = newExpense.amount
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$","")}` //Nesse caso usamos o innerHTML porque estamos criando outro elemento dentro de um elemento que já criamos, nesse caso, uma small dentro de uma span

        //Cria botão de exclusão de despesa
        const expenseDelete = document.createElement("img")
        expenseDelete.classList.add("remove-icon")
        expenseDelete.setAttribute("src", `img/remove.svg`)
        expenseDelete.setAttribute("alt", `remover`)

        //Adiciona as informações no item
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, expenseDelete)

        //Adiciona o item na lista
        expenseList.append(expenseItem)

        //Atualiza os totais
        updateTotals()

        //Limpa o formulário
        clear()


    } catch (error) {
        alert("Não foi possível atualizar a lista de despesas")
        console.log(error)
    }
}

//Atualiza os totais
function updateTotals(){
    try {
        //Recupera todos os itens (li) da lista (ul)
        const items = expenseList.children //Mostra quantos filhos essa lista tem
        
        //Atualiza quantidade de itens da lista, primeiro ele mostra a quantidade de itens, depois faz um if que muda o texto
        expenseQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

        //Vairável para incrementar o total
        let total = 0

        //Percorre cada item (li) da lista (ul)
        for(let item = 0; item < items.length; item++){
            const itemAmount = items[item].querySelector(".expense-amount")

            //Fazendo a limpeza do item para ser possível realizar a soma, remove caracteres não numéricos e substitui vírgula pelo ponto
            let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".") //Essa vírgula na expressão é para que o JS não remova dos centavos, caso contrário ele pula direto para a próxima da próxima casa decimal

            //Converte o valor para float
            value = parseFloat(value)

            //Verificar se é um número válido
            if(isNaN(value)){
                return alert("O valor pode não ser um número")
            }

            //Incrementar o valor total
            total += Number(value)
        }

        
        //Span para adiconar o R$ formatado
        const symbolBRL = document.createElement("small")
        symbolBRL.textContent = "R$"

        //Formata o valor e remove o R$ que será exibido pela small com um estilo customizada
        total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

        //Limpa o conteúdo do elemento, e não só o texto, o HTML também
        expenseTotal.innerHTML = ""

        expenseTotal.append(symbolBRL, total)
    } catch (error) {
        console.log(error)
        alert("Não foi possível atualizar os totais")
    }
}

//Evento que captura clique nos itens da lista
expenseList.addEventListener("click", function (event){

    //Verifica se o elemento clicado é o ícone de remover
    if(event.target.classList.contains("remove-icon")){
        //Obtém a li pai do elemento clicado
        const item = event.target.closest(".expense")

        //Remove o item da lista
        item.remove()

    }

    //Atualiza os totais
    updateTotals()

})

function clear(){
    //Limpa os inputs
    expense.value = ""
    category.value = ""
    amount.value = ""

    //Coloca foco no input
    expense.focus()
}