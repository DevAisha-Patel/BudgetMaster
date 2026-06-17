<?php 
$title = "Analytics";
include "includes/header.php";
?>

<div class="card-modern">
    <h2>Analytics</h2>
    <p class="text-muted">Visual breakdown of your spending.</p>

    <canvas id="analyticsChart"></canvas>
</div>

<script>
checkLogin();
createChart("analyticsChart");
</script>

<?php include "includes/footer.php"; ?>
