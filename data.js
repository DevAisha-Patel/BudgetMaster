// ===============================
// USER
// ===============================

function getUser() {
    return localStorage.getItem("user");
}


function getKey(key) {
    return key + "_" + getUser();
}


// ===============================
// TRANSACTIONS
// ===============================

function getTransactions() {

    return JSON.parse(
        localStorage.getItem(getKey("transactions"))
    ) || [];

}


function saveTransactions(data) {

    localStorage.setItem(
        getKey("transactions"),
        JSON.stringify(data)
    );

}


// ===============================
// GOALS
// ===============================

function getGoal() {

    return JSON.parse(
        localStorage.getItem(getKey("goal"))
    ) || 0;

}


function setGoal(value) {

    localStorage.setItem(
        getKey("goal"),
        JSON.stringify(Number(value))
    );

}