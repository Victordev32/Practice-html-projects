document.addEventListener('DOMContentLoaded', function() {
    const depositForm = document.querySelector('#deposit-form');

    depositForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const amount = parseFloat(document.querySelector('#amount').value);

        if (!isNaN(amount)) {
            updateBalance('deposit', amount);
            addToTransactionHistory('deposit', amount);

            document.querySelector('#amount').value = '';
        }
    });

    function updateBalance(type, amount) {
        // Your code to update the balance file goes here
        // Example: Increment the balance by amount
    }

    function addToTransactionHistory(type, amount) {
        // Your code to add the transaction to the history file goes here
        // Example: Add the transaction with type and amount to the transaction history
    }
});