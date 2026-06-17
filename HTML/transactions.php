<?php 
$title = "All Transactions";
include "includes/header.php";
?>

<div class="card-modern">
    <h2>All Transactions</h2>
    <p class="text-muted">Full history of your income and expenses.</p>

    <div id="allTransactions"></div>
</div>

<script>
checkLogin();

function loadAll() {
    let box = document.getElementById("allTransactions");
    box.innerHTML = "";

    let transactions = getTransactions().reverse();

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
}

loadAll();
</script>

<?php include "includes/footer.php"; ?>
