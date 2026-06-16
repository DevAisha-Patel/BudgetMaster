// ==========================
// LOGIN
// ==========================

function checkLogin(){

    if(!localStorage.getItem("user")){
        window.location.href="login.html";
    }

}


// ==========================
// LOGOUT
// ==========================

function logout(){

    localStorage.removeItem("user");

    window.location.href="login.html";

}



// ==========================
// CATEGORY DETECTION
// ==========================

function autoCategory(name){

    name=name.toLowerCase();


    if(
        name.includes("tesco") ||
        name.includes("food") ||
        name.includes("aldi") ||
        name.includes("restaurant")
    ){
        return "Food";
    }


    if(
        name.includes("rent") ||
        name.includes("house")
    ){
        return "Housing";
    }


    if(
        name.includes("uber") ||
        name.includes("bus") ||
        name.includes("train")
    ){
        return "Transport";
    }


    if(
        name.includes("netflix") ||
        name.includes("game")
    ){
        return "Entertainment";
    }


    return "Other";

}



// ==========================
// ADD TRANSACTION
// ==========================

function addTransaction(type,name,amount){

    let transactions=getTransactions();


    transactions.push({

        id:Date.now(),

        type:type,

        name:name,

        amount:Number(amount),

        category:autoCategory(name),

        date:new Date().toLocaleDateString()

    });


    saveTransactions(transactions);

}



// ==========================
// DELETE
// ==========================

function deleteTransaction(id){

    let transactions=getTransactions();


    transactions =
    transactions.filter(
        t=>t.id!==id
    );


    saveTransactions(transactions);


    location.reload();

}



// ==========================
// EDIT
// ==========================

let editingID=null;



function openEdit(id){

    let transaction =
    getTransactions()
    .find(t=>t.id===id);


    editingID=id;


    document.getElementById("editName").value =
    transaction.name;


    document.getElementById("editAmount").value =
    transaction.amount;

}



function saveEdit(){


    let transactions=getTransactions();


    let transaction =
    transactions.find(
        t=>t.id===editingID
    );


    transaction.name =
    document.getElementById("editName").value;


    transaction.amount =
    Number(
        document.getElementById("editAmount").value
    );


    transaction.category =
    autoCategory(transaction.name);


    saveTransactions(transactions);


    location.reload();

}



// ==========================
// TOTALS
// ==========================

function getTotals(){

    let transactions=getTransactions();


    let income=0;

    let expenses=0;



    transactions.forEach(t=>{


        if(t.type==="income"){

            income+=Number(t.amount);

        }
        else{

            expenses+=Number(t.amount);

        }


    });



    return{

        income,

        expenses,

        balance:income-expenses

    };


}



// ==========================
// CHART
// ==========================


function createChart(id){


    let canvas=document.getElementById(id);


    if(!canvas)return;



    let transactions=getTransactions();



    let categories={};



    transactions.forEach(t=>{


        if(t.type==="expense"){


            categories[t.category] =
            (categories[t.category] || 0)
            + Number(t.amount);


        }


    });



    new Chart(canvas,{

        type:"doughnut",

        data:{


            labels:Object.keys(categories),


            datasets:[{


                data:Object.values(categories),


                backgroundColor:[

                    "#6D5EF8",
                    "#EC4899",
                    "#22C55E",
                    "#F59E0B",
                    "#3B82F6"

                ]


            }]

        }

    });


}