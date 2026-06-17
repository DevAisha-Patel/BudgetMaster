<?php 
$title = "Add Transaction";
include "includes/header.php";
?>

<div class="card-modern">
    <h2>Add Transaction</h2>
    <p class="text-muted">Record your income and spending.</p>

    <select id="type" class="form-control mb-3">
        <option value="income">Income</option>
        <option value="expense">Expense</option>
    </select>

    <input id="name" class="form-control mb-3" placeholder="Transaction name">
    <input id="amount" type="number" class="form-control mb-3" placeholder="Amount">

    <button onclick="add()" class="btn btn-gradient w-100">Add Transaction</button>
</div>

<script>
checkLogin();

function add() {
    let type = document.getElementById("type").value;
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    if (!name || !amount) {
        alert("Please complete all fields");
        return;
    }

    addTransaction(type, name, amount);
    window.location.href = "index.php";
}
</script>

<?php include "includes/footer.php"; ?>
