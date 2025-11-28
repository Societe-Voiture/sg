// JavaScript logic for the online banking application

// Function to fetch and display the banking statement
function fetchBankingStatement() {
    // Simulated data for the banking statement
    const statementData = [
        { date: '2023-10-01', description: 'Salary', amount: 3000 },
        { date: '2023-10-05', description: 'Grocery Shopping', amount: -150 },
        { date: '2023-10-10', description: 'Utility Bill', amount: -100 },
        { date: '2023-10-15', description: 'Transfer to Savings', amount: -500 },
        { date: '2023-10-20', description: 'Freelance Work', amount: 800 },
    ];

    const statementContainer = document.getElementById('bankingStatement');
    statementContainer.innerHTML = ''; // Clear previous content

    statementData.forEach(item => {
        const statementItem = document.createElement('div');
        statementItem.className = 'statement-item';
        statementItem.innerHTML = `
            <span>${item.date}</span>
            <span>${item.description}</span>
            <span>${item.amount < 0 ? '-' : '+'} $${Math.abs(item.amount).toFixed(2)}</span>
        `;
        statementContainer.appendChild(statementItem);
    });
}

// Function to fetch and display transaction history
function fetchTransactionHistory() {
    // Simulated data for transaction history
    const transactionData = [
        { date: '2023-10-01', type: 'Deposit', amount: 3000 },
        { date: '2023-10-05', type: 'Withdrawal', amount: 150 },
        { date: '2023-10-10', type: 'Payment', amount: 100 },
        { date: '2023-10-15', type: 'Transfer', amount: 500 },
        { date: '2023-10-20', type: 'Deposit', amount: 800 },
    ];

    const transactionContainer = document.getElementById('transactionHistory');
    transactionContainer.innerHTML = ''; // Clear previous content

    transactionData.forEach(item => {
        const transactionItem = document.createElement('div');
        transactionItem.className = 'transaction-item';
        transactionItem.innerHTML = `
            <span>${item.date}</span>
            <span>${item.type}</span>
            <span>${item.amount < 0 ? '-' : '+'} $${Math.abs(item.amount).toFixed(2)}</span>
        `;
        transactionContainer.appendChild(transactionItem);
    });
}

// Event listeners for loading banking statement and transaction history
document.addEventListener('DOMContentLoaded', function() {
    fetchBankingStatement();
    fetchTransactionHistory();
});