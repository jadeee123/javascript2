const toggleBtn = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggleBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
});

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in both Name and Email.");
        return false;
    }

    return true;
}

const toggle = document.getElementById("theme-toggle");

toggle.onclick = function(){
    document.body.classList.toggle("dark-mode");
}



