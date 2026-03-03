let promptt = document.getElementById("prompt")
let prompttt = document.getElementById("input")

promptt.addEventListener("click", () => {
    if (prompttt.value === "käyttäjänimi") {
        alert("hienoa!")
    }
    else {
        alert("väärin meni!")
    }
})

