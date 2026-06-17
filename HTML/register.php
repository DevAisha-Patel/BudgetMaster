<?php 
$title = "Register";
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

        <h3 class="text-center mb-3">Create Account</h3>

        <input id="username" class="form-control my-2" placeholder="Username">
        <input id="password" type="password" class="form-control my-2" placeholder="Password">

        <button class="btn btn-success w-100 my-1" onclick="registerUser()">
            Register
        </button>

        <a href="login.php" class="btn btn-link w-100">Back to Login</a>

        <div id="msg" class="mt-3"></div>

    </div>

</div>

<script>
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function registerUser() {

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!user || !pass) {
        show("Enter username and password", "danger");
        return;
    }

    let users = getUsers();

    if (users.find(u => u.username === user)) {
        show("User already exists", "warning");
        return;
    }

    users.push({ username: user, password: pass });
    saveUsers(users);

    show("Account created! You can now log in.", "success");
}

function show(msg, type) {
    document.getElementById("msg").innerHTML =
        `<div class="alert alert-${type}">${msg}</div>`;
}
</script>

</body>
</html>
