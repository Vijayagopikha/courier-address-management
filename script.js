
/* CLEAR ONE SLIP */

function clearSlip(number) {
    if (!confirm("Do you want to clear this address box?")) {
        return;
    }

    document.getElementById("from" + number).value = "";
    document.getElementById("to" + number).value = "";
}

/* CLEAR ALL FOUR SLIPS */

function clearAll() {
    if (!confirm("Clear all four courier slips?")) {
        return;
    }

    for (let i = 1; i <= 4; i++) {
        document.getElementById("from" + i).value = "";
        document.getElementById("to" + i).value = "";
    }
}

/* COPY FIRST FROM ADDRESS TO ALL */

// function copyFirstSender() {
//     const sender = document.getElementById("from1").value.trim();

//     if (!sender) {
//         alert("Please enter FROM address in the first box.");
//         return;
//     }

//     for (let i = 2; i <= 4; i++) {
//         document.getElementById("from" + i).value = sender;
//     }

//     alert("Sender address copied to all four boxes!");
// }

/* SAVE PERMANENT SENDER ADDRESS */

// function saveSender() {
//     const sender = document.getElementById("from1").value.trim();

//     if (!sender) {
//         alert("Please enter your FROM address in box 1.");
//         return;
//     }

//     localStorage.setItem("courierSenderAddress", sender);

//     alert("Sender address saved successfully!");
// }

/* LOAD SAVED SENDER ADDRESS */

// function loadSender() {
//     const sender = localStorage.getItem("courierSenderAddress");

//     if (!sender) {
//         alert("No saved sender address found.");
//         return;
//     }

//     for (let i = 1; i <= 4; i++) {
//         document.getElementById("from" + i).value = sender;
//     }

//     alert("Sender address loaded into all four boxes!");
// }
