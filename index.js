function collectData() {
    let basicSalary = Number(document.getElementById("basicSalary").value)
    let hra = Number(document.getElementById("hra").value)
    let da = Number(document.getElementById("da").value)
    let tda = Number(document.getElementById("tda").value)
    let pf = Number(document.getElementById("pf").value)

    let grossSalary = basicSalary + (basicSalary*hra/100) + (basicSalary*da/100)
    let totalSal = grossSalary - ((basicSalary*tda/100)+(basicSalary*pf/100))

    localStorage.setItem("basicSalary", basicSalary)
    localStorage.setItem("hra", hra)
    localStorage.setItem("da", da)
    localStorage.setItem("tda", tda)
    localStorage.setItem("pf", pf)
    localStorage.setItem("gross", Math.round(grossSalary))
    localStorage.setItem("total", Math.round(totalSal))
}

function handleClick(){
    collectData();
    window.location.href = "calc.html";
}
