const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const money_invest = document.getElementById('money-invest');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

// Dados iniciais de exemplo para não começar vazio
const dummyTransactions = [
    { id: 1, text: 'Salário', amount: 5000, type: 'receita', date: new Date().toLocaleDateString('pt-BR') },
    { id: 2, text: 'Aluguel', amount: 1800, type: 'despesa', date: new Date().toLocaleDateString('pt-BR') },
    { id: 3, text: 'FIIs (MXRF11)', amount: 500, type: 'investimento', date: new Date().toLocaleDateString('pt-BR') }
];

// Pega do LocalStorage ou usa os exemplos
let transactions = localStorage.getItem('transactions') !== null ? JSON.parse(localStorage.getItem('transactions')) : dummyTransactions;

// Função para adicionar transação
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Por favor, preencha a descrição e o valor.');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: +amount.value, // O "+" converte string para número
        type: type.value,
        // Adiciona a data de hoje formatada
        date: new Date().toLocaleDateString('pt-BR') 
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    updateLocalStorage();

    text.value = '';
    amount.value = '';
}

// Gerar ID numérico aleatório
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Adicionar a transação na lista visual (DOM)
function addTransactionDOM(transaction) {
    // Define o ícone baseado no tipo
    let iconType = '';
    if(transaction.type === 'receita') iconType = 'bx-trending-up';
    else if(transaction.type === 'despesa') iconType = 'bx-trending-down';
    else iconType = 'bx-rocket';

    const item = document.createElement('li');
    // Adiciona a classe (receita, despesa ou investimento) para cor
    item.classList.add(transaction.type);

    item.innerHTML = `
        <div class="list-item-left">
            <i class='bx ${iconType} list-icon'></i>
            <div class="item-info">
                <h4>${transaction.text}</h4>
                <p>${transaction.date} • ${transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</p>
            </div>
        </div>
        <div class="list-item-right">
            <span class="item-amount">R$ ${Math.abs(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
                <i class='bx bx-trash'></i>
            </button>
        </div>
    `;

    // Adiciona no topo da lista (mais recente primeiro)
    list.prepend(item);
}

// Atualizar os totais dos cards
function updateValues() {
    const receitas = transactions
        .filter(t => t.type === 'receita')
        .reduce((acc, t) => acc + t.amount, 0);

    const despesas = transactions
        .filter(t => t.type === 'despesa')
        .reduce((acc, t) => acc + t.amount, 0);
    
    const investimentos = transactions
        .filter(t => t.type === 'investimento')
        .reduce((acc, t) => acc + t.amount, 0);

    // Cálculo do Saldo: Receitas - Despesas - Investimentos (pois o dinheiro saiu da conta corrente)
    const total = receitas - despesas - investimentos;

    balance.innerText = formatCurrency(total);
    money_plus.innerText = formatCurrency(receitas);
    money_minus.innerText = formatCurrency(despesas);
    money_invest.innerText = formatCurrency(investimentos);
}

// Função auxiliar para formatar moeda brasileira
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Remover transação
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

// Atualizar o LocalStorage do navegador
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Função inicializadora
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();
form.addEventListener('submit', addTransaction);
// --- LÓGICA DO MODO ESCURO (DARK MODE) ---

const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// 1. Verifica se o usuário já havia escolhido o modo escuro antes
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.classList.replace('bx-moon', 'bx-sun'); // Troca o ícone para o sol
}

// 2. Evento de clique no botão
themeToggleBtn.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no <body>
    document.body.classList.toggle('dark-mode');
    
    // Verifica se a classe foi adicionada ou removida para atualizar o ícone e salvar
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
});