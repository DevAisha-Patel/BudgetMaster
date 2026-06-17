<?php 
$title = "Dashboard";
include "includes/header.php";
?>

<div class="hero mb-4">
    <h2 id="welcome"></h2>
    <p>Track spending, build savings, reach goals.</p>
</div>

<!-- CARDS -->
<div class="row g-3">

    <div class="col-md-3">
        <div class="card-modern text-center">
            <h6>Income</h6>
            <h2 class="text-success">£<span id="income">0</span></h2>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card-modern text-center">
            <h6>Expenses</h6>
            <h2 class="text-danger">£<span id="expenses">0</span></h2>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card-modern text-center">
            <h6>Balance</h6>
            <h2>£<span id="balance">0</span></h2>
        </div>
    </div>

    <div class="col-md-3">
        <div class="card-modern text-center">
            <h6>Goal</h6>
            <h2>£<span id="goal">0</span></h2>
        </div>
    </div>

</div>

<!-- CONNECT BANK ABOVE SAVINGS -->
<div class="card-modern mt-4 text-center">
    <div class="bank-icon">🏦</div>
    <h4>Connect Your Bank</h4>
    <p class="text-muted">Automatically import transactions using Open Banking.</p>
    <button class="btn btn-gradient" disabled>Coming Soon</button>
</div>

<!-- SAVINGS GOAL -->
<div class="card-modern mt-4">
    <h4>Savings Goal</h4>
    <p>Set a savings goal and track your progress towards it.</p>

    <input id="goalInput" type="number" class="form-control mb-2" placeholder="Set savings goal (£)">
    <button class="btn btn-gradient mb-3" onclick="saveGoal()">Save Goal</button>

    <div class="progress">
        <div id="goalBar" class="progress-bar">0%</div>
    </div>
</div>

<!-- CHART -->
<div class="card-modern mt-4">
    <h4>Spending Breakdown</h4>
    <canvas id="spendingChart"></canvas>
</div>

<!-- RECENT TRANSACTIONS -->
<div class="card-modern mt-4">
    <h4>Recent Transactions</h4>
    <div id="transactions"></div>

    <a href="transactions.php" class="btn btn-light w-100 mt-3">View All Transactions</a>
</div>

<script>
checkLogin();

document.getElementById("welcome").innerText =
"Welcome back, " + getUser() + " 👋";

function loadDashboard() {

    let totals = getTotals();
    let savings = getSavingsData();
    let goal = getGoal();

    document.getElementById("income").innerText = totals.income;
    document.getElementById("expenses").innerText = totals.expenses;
    document.getElementById("balance").innerText = totals.balance;
    document.getElementById("goal").innerText = goal;

    document.getElementById("goalInput").value = goal || "";

    let percent = goal > 0 ? (savings.saved / goal) * 100 : 0;
    percent = Math.min(percent, 100);

    let bar = document.getElementById("goalBar");
    bar.style.width = percent + "%";
    bar.innerText = Math.floor(percent) + "%";

    let box = document.getElementById("transactions");
    box.innerHTML = "";

    let transactions = getTransactions().reverse().slice(0, 5);

    transactions.forEach(t => {
        box.innerHTML += `
        <div class="transaction d-flex justify-content-between">
            <div>
                <b>${t.name}</b><br>
                <small>${t.category}</small>
            </div>
            <div>
                <span class="${t.type === "income" ? "text-success" : "text-danger"}">
                    £${t.amount}
                </span>
            </div>
        </div>
        `;
    });

    createChart("spendingChart");
}

function saveGoal() {
    let value = Number(document.getElementById("goalInput").value);

    if (!value || value <= 0) {
        alert("Enter a valid goal amount");
        return;
    }

    setGoal(value);
    loadDashboard();
}

loadDashboard();
</script>

<?php include "includes/footer.php"; ?>
