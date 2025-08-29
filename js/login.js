function login(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (email === 'influencer@ControledeGastos.com' && senha === '04072025') {
        window.location.href = 'index.html';
    } else {
        alert('Usuário ou senha inválidos');
    }
}