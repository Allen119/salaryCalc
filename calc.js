window.onload = function() {
    document.getElementById("BS").innerText = localStorage.getItem("basicSalary")
    document.getElementById("HRA").innerText = localStorage.getItem("hra") +"%"
    document.getElementById("DA").innerText = localStorage.getItem("da") +"%"
    document.getElementById("TDA").innerText = localStorage.getItem("tda") +"%"
    document.getElementById("PF").innerText = localStorage.getItem("pf") +"%"
    document.getElementById("gross").innerText = localStorage.getItem("gross")
    document.getElementById("total").innerText = localStorage.getItem("total")
}