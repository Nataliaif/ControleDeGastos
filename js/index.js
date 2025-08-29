//Carregar despesas do Local Storage
const despesas = carregarDespesas();

//Carregar entradas do Local Storage
const entradas = carregarEntradas();

//Calcular total gasto

    //const total = despesas.reduce((acc, item) => acc + Number(item.valor), 0);
    //document.getElementById('TotalGasto').innerText = `R$ ${total.toFixed(2)}`;

// Calcular totais
const totalDespesas = despesas.reduce((acc, item) => acc + Number(item.valor), 0);
const totalEntradas = entradas.reduce((acc, item) => acc + Number(item.valor), 0);
const saldoFinal = totalEntradas - totalDespesas;

// Atualizar no HTML
document.getElementById('TotalEntradas').innerText = `R$ ${totalEntradas.toFixed(2)}`;
document.getElementById('TotalDespesas').innerText = `R$ ${totalDespesas.toFixed(2)}`;
document.getElementById('SaldoFinal').innerText = `R$ ${saldoFinal.toFixed(2)}`;



//Exibir últimas 3 despesas

    //const ultimas = despesas.slice(-3).reverse();
    //const ul = document.getElementById('ultimasDespesas');

    //if (ultimas.length === 0) {
    //  ul.innerHTML = "<li class='list-group-item'>Nenhuma despesa cadastrada.</li>";
    //} else {
    //   ultimas.forEach(item => {
    //       const li = document.createElement('li');
    //       li.className = 'list-group-item';
    //       li.innerText = `${item.descricao} - R$ ${Number(item.valor).toFixed(2)} em ${item.data}`;
    //       ul.appendChild(li);
    //   });
    //}

function carregarUltimasDespesas() {
    const dados = localStorage.getItem(STORAGE_KEY_DESPESAS);
    const despesas = dados ? JSON.parse(dados) : [];

    const ultimas = despesas.slice(-3).reverse();
    const ul = document.getElementById('ultimasDespesas');

    if (ultimas.length === 0) {
        ul.innerHTML = "<li class='list-group-item'>Nenhuma despesa cadastrada.</li>";
    } else {
        ultimas.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.innerText = `${item.descricao} - R$ ${Number(item.valor).toFixed(2)} em ${item.data}`;
            ul.appendChild(li);
        });
    }
}

//Exibir últimas 3 entradas
function carregarUltimasEntradas() {
    const dados = localStorage.getItem(STORAGE_KEY_ENTRADAS);
    const entradas = dados ? JSON.parse(dados) : [];

    const ultimas = entradas.slice(-3).reverse();
    const ul = document.getElementById('ultimasEntradas');

    if (ultimas.length === 0) {
        ul.innerHTML = "<li class='list-group-item'>Nenhuma entrada cadastrada.</li>";
    } else {
        ultimas.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.innerText = `${item.descricao} - R$ ${Number(item.valor).toFixed(2)} em ${item.data}`;
            ul.appendChild(li);
        });
    }
}


carregarUltimasDespesas();
carregarUltimasEntradas();