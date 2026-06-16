// Elements

const transactionHistory = document.getElementById("transaction-history");

const totalIncomeEl = document.getElementById("total-income");
const totalExpensesEl = document.getElementById("total-expenses");
const balanceEl = document.getElementById("balance");

const statusMessage = document.getElementById("status-message");
const bankMessage = document.getElementById("bank-message");

// Data

let transactions = [];

// Bank Button

document
    .getElementById("connect-bank")
    .addEventListener("click", function () {

        bankMessage.innerHTML = `
            <div class="alert alert-info alert-dismissible fade show">
                🏦 Bank connection is coming soon!
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    });

// Income

function addIncome() {

    const description = document
        .getElementById("income-description")
        .value.trim();

    const amount = parseFloat(
        document.getElementById("income-amount").value
    );

    if (!description || isNaN(amount) || amount <= 0) {
        showMessage("Please enter a valid income.", "warning");
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        category: "Income",
        amount,
        type: "Income"
    });

    renderTransactions();
    updateSummary();

    document.getElementById("income-description").value = "";
    document.getElementById("income-amount").value = "";

    showMessage(`✅ Income added (£${amount.toFixed(2)})`, "success");
}

// Expense

function addExpense() {

    const description = document
        .getElementById("expense-description")
        .value.trim();

    const category = document
        .getElementById("expense-category")
        .value;

    const amount = parseFloat(
        document.getElementById("expense-amount").value
    );

    if (!description || isNaN(amount) || amount <= 0) {
        showMessage("Please enter a valid expense.", "warning");
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        category,
        amount,
        type: "Expense"
    });

    renderTransactions();
    updateSummary();

    document.getElementById("expense-description").value = "";
    document.getElementById("expense-amount").value = "";

    showMessage(`💸 Expense added (£${amount.toFixed(2)})`, "danger");
}

// Render Table

function renderTransactions() {

    transactionHistory.innerHTML = "";

    transactions.forEach(transaction => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.description}</td>
            <td>${transaction.category}</td>
            <td>£${transaction.amount.toFixed(2)}</td>

            <td>
                <span class="badge ${
                    transaction.type === "Income"
                        ? "bg-success"
                        : "bg-danger"
                }">
                    ${transaction.type}
                </span>
            </td>

            <td>
                <button
                    class="btn btn-sm btn-outline-danger"
                    onclick="deleteTransaction(${transaction.id})">
                    Delete
                </button>
            </td>
        `;

        transactionHistory.appendChild(row);
    });
}

// Delete Transaction

function deleteTransaction(id) {

    transactions = transactions.filter(
        t => t.id !== id
    );

    renderTransactions();
    updateSummary();

    showMessage("🗑️ Transaction deleted", "secondary");
}

// Summary

function updateSummary() {

    const income = transactions
        .filter(t => t.type === "Income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
        .filter(t => t.type === "Expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    totalIncomeEl.textContent = income.toFixed(2);
    totalExpensesEl.textContent = expenses.toFixed(2);
    balanceEl.textContent = balance.toFixed(2);

    balanceEl.classList.remove("text-success", "text-danger");

    if (balance >= 0) {
        balanceEl.classList.add("text-success");
    } else {
        balanceEl.classList.add("text-danger");
    }
}

// Clear All

function clearAll() {

    if (transactions.length === 0) {
        showMessage("Nothing to clear.", "warning");
        return;
    }

    transactions = [];

    renderTransactions();
    updateSummary();

    showMessage("🧹 All transactions cleared", "info");
}

// Bootstrap Message System

function showMessage(message, type) {

    statusMessage.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    setTimeout(() => {
        statusMessage.innerHTML = "";
    }, 4000);
}

renderTransactions();
updateSummary();