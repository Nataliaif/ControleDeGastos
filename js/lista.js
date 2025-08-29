// Carregar despesas e preencher a tabela
const despesas = carregarDespesas();
const tbody = document.getElementById('tabelaDespesas');

if (despesas.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.className = 'text-center';
    td.innerText = 'Nenhuma despesa cadastrada.';
    tr.appendChild(td);
    tbody.appendChild(tr);
} else {
    despesas.forEach(despesa => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${despesa.descricao}</td>
            <td>R$ ${Number(despesa.valor).toFixed(2)}</td>
            <td>${despesa.data}</td>
            <td>${despesa.categoria}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="excluirDespesa('${despesa.id}')">
                    Excluir
                </button>
            </td>
    `;
        tbody.appendChild(tr);
    });
}

// Função para excluir uma despesa
function excluirDespesa(id) {
    if (confirm('Deseja realmente excluir esta despesa?')) {
        removerDespesa(id);
        alert('Despesa excluída com sucesso!');
        location.reload(); // Recarrega a página para atualizar a tabela
    }
}








// Carregar entradas e preencher a tabela
const entradas = carregarEntradas();
const tbodyEntradas = document.getElementById('tabelaEntradas');

if (entradas.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.className = 'text-center';
    td.innerText = 'Nenhuma entrada cadastrada.';
    tr.appendChild(td);
    tbodyEntradas.appendChild(tr);
} else {
    entradas.forEach(entrada => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${entrada.descricao}</td>
            <td>R$ ${Number(entrada.valor).toFixed(2)}</td>
            <td>${entrada.data}</td>
            <td>${entrada.categoria}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="excluirEntrada('${entrada.id}')">
                    Excluir
                </button>
            </td>
    `;
        tbodyEntradas.appendChild(tr);
    });
}

// Função para excluir uma entrada
function excluirEntrada(id) {
    if (confirm('Deseja realmente excluir esta entrada?')) {
        removerEntrada(id);
        alert('Entrada excluída com sucesso!');
        location.reload(); // Recarrega a página para atualizar a tabela
    }
}


function atualizarSaldoTotal() {
    const entradas = carregarEntradas();
    const despesas = carregarDespesas();

    const totalEntradas = entradas.reduce((acc, item) => acc + Number(item.valor), 0);
    const totalDespesas = despesas.reduce((acc, item) => acc + Number(item.valor), 0);

    const saldo = totalEntradas - totalDespesas;

    const saldoElemento = document.getElementById('saldoTotal');
    saldoElemento.innerText = `R$ ${saldo.toFixed(2)}`;

    // Altera cor do texto se negativo
    saldoElemento.classList.remove('text-success', 'text-danger');
    saldoElemento.classList.add(saldo >= 0 ? 'text-success' : 'text-danger');
}


atualizarSaldoTotal();