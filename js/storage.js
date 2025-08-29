//Nome da chave no Local Storage
const STORAGE_KEY_DESPESAS = 'despesas';
const STORAGE_KEY_ENTRADAS = 'entradas';

//Carregar todas as despesas
function carregarDespesas(){
    const dados = localStorage.getItem(STORAGE_KEY_DESPESAS);
    return dados ? JSON.parse(dados) : [];
}

//Carregar todas as entradas
function carregarEntradas(){
    const dados = localStorage.getItem(STORAGE_KEY_ENTRADAS);
    return dados ? JSON.parse(dados) : [];
}

//Salvar uma nova despesa
function salvarDespesa(despesa) {
    const despesas = carregarDespesas();     // carrega as despesas anteriores
    despesas.push(despesa);                  // adiciona a nova despesa ao final da lista
    localStorage.setItem(STORAGE_KEY_DESPESAS, JSON.stringify(despesas));
}

//Salvar uma nova entrada
function salvarEntrada(entrada) {
    const entradas = carregarEntradas();
    entradas.push(entrada);
    localStorage.setItem(STORAGE_KEY_ENTRADAS, JSON.stringify(entradas));
}

//Remover uma despesa pelo ID
function removerDespesa(id){
    const despesas = carregarDespesas();
    const despesasAtualizadas = despesas.filter(item => item.id !== id);  //(item => item.id !== id)? Mantenha todos os itens cujo id é diferente do id que quero remover
    localStorage.setItem(STORAGE_KEY_DESPESAS, JSON.stringify(despesasAtualizadas)); //Salva o novo array de despesas, sem a que foi removida, no localStorage
}

//Remover uma entrada pelo ID
function removerEntrada(id){
    const entradas = carregarEntradas();
    const entradasAtualizadas = entradas.filter(item => item.id !== id);  //(item => item.id !== id)? Mantenha todos os itens cujo id é diferente do id que quero remover
    localStorage.setItem(STORAGE_KEY_ENTRADAS, JSON.stringify(entradasAtualizadas)); //Salva o novo array de despesas, sem a que foi removida, no localStorage
}