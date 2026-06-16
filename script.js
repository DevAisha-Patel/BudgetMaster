function checkLogin() {
    if (!localStorage.getItem("user")) {
        window.location.href = "login.html";
    }
}

checkLogin();

let transactions = getTransactions();

let budget = getBudget();
let goal = getGoal();

// ---------------- LOGIN ----------------

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// ---------------- AUTO CATEGORY ----------------

function autoCategory(desc) {

    desc = desc.toLowerCase();

    if (desc.includes("tesco") || desc.includes("aldi")) return "Food";
    if (desc.includes("rent")) return "Housing";
    if (desc.includes("uber") || desc.includes("bus")) return "Transport";
    if (desc.includes("netflix")) return "Entertainment";

    return "Other";
}

// ---------------- ADD ----------------

function addTransaction() {

    const type = document.getElementById("type").value;
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!desc || isNaN(amount)) return;

    transactions.push({
        id: Date.now(),
        type,
        desc,
        amount,
        category: autoCategory(desc)
    });

    saveTransactions(transactions);

    document.getElementById("msg").innerHTML =
        `<div class="alert alert-success">Added ✔</div>`;
}

// ---------------- DASHBOARD ----------------

function updateDashboard() {

    const income = transactions.filter(t => t.type === "Income")
        .reduce((a,b)=>a+b.amount,0);

    const expenses = transactions.filter(t => t.type === "Expense")
        .reduce((a,b)=>a+b.amount,0);

    const balance = income - expenses;

    if (document.getElementById("income"))
        document.getElementById("income").textContent = income;

    if (document.getElementById("expenses"))
        document.getElementById("expenses").textContent = expenses;

    if (document.getElementById("budget"))
        document.getElementById("budget").textContent = budget;

    if (document.getElementById("goal"))
        document.getElementById("goal").textContent = goal;

    if (document.getElementById("goalBar")) {

        let percent = Math.min((income / goal) * 100, 100);

        document.getElementById("goalBar").style.width = percent + "%";
        document.getElementById("goalBar").textContent = percent.toFixed(0) + "%";
    }
}

// ---------------- CHART ----------------

function loadChart() {

    const ctx = document.getElementById("chart");
    if (!ctx) return;

    const categories = {};

    transactions.forEach(t => {
        if (t.type === "Expense") {
            categories[t.category] =
                (categories[t.category] || 0) + t.amount;
        }
    });

    new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: ["red","blue","green","orange","purple"]
            }]
        }
    });
}

// ---------------- INIT ----------------

updateDashboard();
loadChart();