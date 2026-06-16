function getTransactions() {
    return JSON.parse(localStorage.getItem("transactions")) || [];
}

function saveTransactions(data) {
    localStorage.setItem("transactions", JSON.stringify(data));
}

function getBudget() {
    return JSON.parse(localStorage.getItem("budget")) || 1000;
}

function saveBudget(value) {
    localStorage.setItem("budget", JSON.stringify(value));
}

function getGoal() {
    return JSON.parse(localStorage.getItem("goal")) || 500;
}

function saveGoal(value) {
    localStorage.setItem("goal", JSON.stringify(value));
}