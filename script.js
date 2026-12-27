
// 1. Dark and Light Mode
function changeMode() {
    document.body.classList.toggle("dark");
}

// 2. Email Validation
function validateForm() {
    let email = document.getElementById("email").value;
    let error = document.getElementById("error");

    if (email === "" || !email.includes("@") || !email.includes(".")) {
        error.innerHTML = "Please enter a valid email!";
        return false;
    }

    error.innerHTML = "Email submitted successfully!";
    return false;
}

// 3. Back to Top Button
window.onscroll = function() {
    let btn = document.getElementById("topBtn");

    if (document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({top: 0, behavior: "smooth"});
}
