
const button = document.getElementById("welcomeBtn");

button.addEventListener("click", function() {
    document.getElementById("message").textContent =
        "Congratulations! Your website is working!";
});
