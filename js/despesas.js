// Quando o documento estiver carregado
document.getElementById('formDespesa').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obter valores dos campos
    const descricao = document.getElementById('descricao').value.trim();
    const valor = parseFloat(document.getElementById('valor').value);
    const data = document.getElementById('data').value;
    const categoria = document.getElementById('categoria').value;
    
    // Validação simples
    if (!descricao || isNaN(valor) || !data || !categoria) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }
    
    // Criar um objeto de despesa
    const despesa = {
        id: gerarIdUnico(),
        descricao,
        valor,
        data,
        categoria
    };
    
    // Salvar no Local Storage
    salvarDespesa(despesa);
    
    // Confirmar e limpar formulário
    alert('Despesa cadastrada com sucesso!');
    document.getElementById('formDespesa').reset();
});

// Função para gerar um ID único
function gerarIdUnico() {
    return '_' + Math.random().toString(36).substr(2, 9);
}