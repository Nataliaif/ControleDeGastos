const despesas = carregarDespesas();
const entradas = carregarEntradas();

// Função para agrupar por categoria
function agruparPorCategoria(dados) {
    const resultado = {};
    dados.forEach(item => {
        if (resultado[item.categoria]) {
            resultado[item.categoria] += Number(item.valor);
        } else {
            resultado[item.categoria] = Number(item.valor);
        }
    });
    return resultado;
}

// Função para agrupar por data
function agruparPorData(dados) {
    const resultado = {};
    dados.forEach(item => {
        if (resultado[item.data]) {
            resultado[item.data] += Number(item.valor);
        } else {
            resultado[item.data] = Number(item.valor);
        }
    });
    return resultado;
}

/* DESPESAS */

// Gráfico de categorias (despesas)
const dadosCategorias = agruparPorCategoria(despesas);
const labelsCategorias = Object.keys(dadosCategorias);
const valoresCategorias = Object.values(dadosCategorias);

new Chart(document.getElementById('graficoCategorias'), {
    type: 'pie',
    data: {
        labels: labelsCategorias,
        datasets: [{
            data: valoresCategorias,
            backgroundColor: [
                '#007bff', '#dc3545', '#ffc107', '#28a745', '#6610f2', '#fd7e14', '#6c757d'
            ]
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' }
        }
    }
});

// Gráfico de datas (despesas)
const dadosDatas = agruparPorData(despesas);
const labelsDatas = Object.keys(dadosDatas);
const valoresDatas = Object.values(dadosDatas);

new Chart(document.getElementById('graficoDatas'), {
    type: 'bar',
    data: {
        labels: labelsDatas,
        datasets: [{
            label: 'Despesas (R$)',
            data: valoresDatas,
            backgroundColor: '#dc3545'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

/* ENTRADAS */

// Gráfico de categorias (entradas)
const dadosEntradasCategorias = agruparPorCategoria(entradas);
const labelsEntradasCategorias = Object.keys(dadosEntradasCategorias);
const valoresEntradasCategorias = Object.values(dadosEntradasCategorias);

new Chart(document.getElementById('graficoEntradasCategorias'), {
    type: 'pie',
    data: {
        labels: labelsEntradasCategorias,
        datasets: [{
            data: valoresEntradasCategorias,
            backgroundColor: [
                '#28a745', '#17a2b8', '#ffc107', '#6f42c1', '#20c997', '#fd7e14', '#343a40'
            ]
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' }
        }
    }
});

// Gráfico de datas (entradas)
const dadosEntradasDatas = agruparPorData(entradas);
const labelsEntradasDatas = Object.keys(dadosEntradasDatas);
const valoresEntradasDatas = Object.values(dadosEntradasDatas);

new Chart(document.getElementById('graficoEntradasDatas'), {
    type: 'bar',
    data: {
        labels: labelsEntradasDatas,
        datasets: [{
            label: 'Entradas (R$)',
            data: valoresEntradasDatas,
            backgroundColor: '#28a745'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
