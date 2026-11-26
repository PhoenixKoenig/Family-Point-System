// localStorage.setItem("APoints", 0);
// localStorage.setItem("JPoints", 0);
// localStorage.setItem("KPoints", 0);
// document.getElementById("ID").textContent = variable;

let APoints = Number(localStorage.getItem("APoints"))
let JPoints = Number(localStorage.getItem("JPoints"))
let KPoints = Number(localStorage.getItem("KPoints"))


function update() {
    document.getElementById("Anton Points").textContent = "Anton: " + APoints;
    document.getElementById("Johanna Points").textContent = "Johanna: " + JPoints;
    document.getElementById("Katharina Points").textContent = "Katharina: " + KPoints;

    localStorage.setItem("APoints", APoints);
    localStorage.setItem("JPoints", JPoints);
    localStorage.setItem("KPoints", KPoints);
}

function win() {
    alert("win")
    let win = document.getElementById("choice").value
    if (win === "Anton") {
        APoints += 2;
    }
    if (win === "Johanna") {
        JPoints += 2;
    }
    if (win === "Katharina") {
        KPoints += 2;
    }
    update()
}

function mid() {
    alert("mid")
    let mid = document.getElementById("choice").value
    if (mid === "Anton") {
        APoints += 1;
    }
    if (mid === "Johanna") {
        JPoints += 1;
    }
    if (mid === "Katharina") {
        KPoints += 1;
    }
    update()
}

function loose() {
    alert("loose")
    let loose = document.getElementById("choice").value
    if (loose === "Anton") {
        APoints += 0;
    }
    if (loose === "Johanna") {
        JPoints += 0;
    }
    if (loose === "Katharina") {
        KPoints += 0;
    }
    update()
}

update()
