function checkLogin() {
    if (!localStorage.getItem("user")) {
        window.location.href = "../HTML/login.html";
    }
    checkMonthlyReset();
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "../HTML/login.html";
}

function checkMonthlyReset() {
    const user = getUser();
    if (!user) return;

    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const lastMonthKey = getKey("lastMonth");
    const lastMonth = localStorage.getItem(lastMonthKey);

    if (!lastMonth) {
        localStorage.setItem(lastMonthKey, currentMonth);
        return;
    }

    if (lastMonth === currentMonth) return;

    const transactions = getTransactions();

    const archiveKey = getKey("archive_" + lastMonth);
    localStorage.setItem(archiveKey, JSON.stringify(transactions));

    // Keep income, wipe expenses for the new month
    saveTransactions(transactions.filter(t => t.type === "income"));

    localStorage.setItem(lastMonthKey, currentMonth);
}

function deleteTransaction(id) {
    let transactions = getTransactions();
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions(transactions);
    location.reload();
}

let editingID = null;

function openEdit(id) {
    let transaction = getTransactions().find(t => t.id === id);
    editingID = id;

    document.getElementById("editName").value = transaction.name;
    document.getElementById("editAmount").value = transaction.amount;
    document.getElementById("editCategory").value = transaction.category;
}

function saveEdit() {
    let transactions = getTransactions();
    let transaction = transactions.find(t => t.id === editingID);

    transaction.name = document.getElementById("editName").value;
    transaction.amount = Number(document.getElementById("editAmount").value);
    transaction.category = document.getElementById("editCategory").value;

    saveTransactions(transactions);
    location.reload();
}

function getTotals() {
    let transactions = getTransactions();
    let income = 0;
    let expenses = 0;

    transactions.forEach(t => {
        if (t.type === "income") {
            income += Number(t.amount);
        } else {
            expenses += Number(t.amount);
        }
    });

    return {
        income,
        expenses,
        balance: income - expenses
    };
}

function createChart(id) {
    let canvas = document.getElementById(id);
    if (!canvas) return;

    let transactions = getTransactions();
    let categories = {};

    transactions.forEach(t => {
        if (t.type === "expense") {
            categories[t.category] =
                (categories[t.category] || 0) + Number(t.amount);
        }
    });

    new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: [
                    "#6D5EF8",
                    "#EC4899",
                    "#22C55E",
                    "#F59E0B",
                    "#3B82F6",
                    "#8B5CF6",
                    "#EF4444",
                    "#10B981",
                    "#9CA3AF"
                ]
            }]
        }
    });
}

function addSavings(amount) {
    let data = getSavingsData();
    data.saved += Number(amount);
    saveSavingsData(data);
}