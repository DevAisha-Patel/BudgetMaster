<!DOCTYPE html>
<html>

<head>
    <title><?php echo $title ?? "Budget Master"; ?></title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="../styles.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>

<body>

<nav class="navbar px-4 py-3">
    <span class="navbar-brand">Budget Master</span>

    <div>
        <a href="index.php" class="btn btn-light btn-sm">Dashboard</a>
        <a href="transactions.php" class="btn btn-light btn-sm">Transactions</a>
        <a href="add.php" class="btn btn-light btn-sm">Add</a>
        <a href="analytics.php" class="btn btn-light btn-sm">Analytics</a>
        <button class="btn btn-danger btn-sm" onclick="logout()">Logout</button>
    </div>
</nav>

<div class="container py-4">
