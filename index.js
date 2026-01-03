document.querySelector(".card").style.display = "none";

function confirm(index) {
    const nameInput = document.getElementById("nameInput").value;
    const idInput = document.getElementById("idInput").value;
    if (nameInput.trim() === "" || idInput.trim() === "") {
        alert('vui lòng điền đầy đủ thông tin');
        return;
    }
    
    document.querySelector(".form").style.display = "none";
    document.querySelector(".card").style.display = "flex";

    document.getElementById("nameCard").textContent = nameInput;
    document.getElementById("idCard").textContent = idInput;
}