<?php 
$title = "Login";
?>

<!DOCTYPE html>
<html>
<head>
    <title><?php echo $title; ?></title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="../styles.css">
</head>

<body class="bg-light">

<div class="container py-5">

    <div class="card p-4 mx-auto" style="max-width:420px;">

        <h3 class="text-center mb-3">Budget Master Login</h3>

        <input id="username" class="form-control my-2" placeholder="Username">
        <input id="password" type="password" class="form-control my-2" placeholder="Password">

        <button class="btn btn-primary w-100 my-1" onclick="login()">
            Login
        </button>

        <a href="register.php" class="btn btn-link w-100">Create Account</a>

        <div id="msg" class="mt-3"></div>

    </div>

</div>

<script>
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function login() {

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    let users = getUsers();

    const match = users.find(u => u.username === user && u.password === pass);

    if (!match) {
        document.getElementById("msg").innerHTML =
            `<div class="alert alert-danger">Invalid login</div>`;
        return;
    }

    localStorage.setItem("user", user);
    window.location.href = "index.php";
}
</script>

</body>
</html>
