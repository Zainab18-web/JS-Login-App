document.addEventListener("DOMContentLoaded", function() {

    // Hard-coded users
    const emails = ["a@example.com", "b@example.com", "c@example.com", "d@example.com", "e@example.com"];
    const passwords = ["pass1", "pass2", "pass3", "pass4", "pass5"];

    const loginBtn = document.getElementById("loginBtn");
    const message = document.getElementById("message");
    const container = document.querySelector(".login-container");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    // Login function
    function login() {
        const userEmail = emailInput.value;
        const userPassword = passwordInput.value;
        let foundEmail = false;

        for (let i = 0; i < emails.length; i++) {
            if (emails[i] === userEmail) {
                foundEmail = true;
                if (passwords[i] === userPassword) {
                    message.style.color = "green";
                    message.textContent = "Login Successful ✅";
                    console.log("Login Successful ✅");
                } else {
                    message.style.color = "red";
                    message.textContent = "Password is incorrect ❌";
                    console.log("Password is incorrect ❌");
                    container.classList.add("shake");
                    setTimeout(() => container.classList.remove("shake"), 500);
                }
                return;
            }
        }

        if (!foundEmail) {
            message.style.color = "red";
            message.textContent = "Email not found ❌";
            console.log("Email not found ❌");
            container.classList.add("shake");
            setTimeout(() => container.classList.remove("shake"), 500);
        }
    }

    // Button click
    loginBtn.addEventListener("click", login);

    // Enter key support
    emailInput.addEventListener("keypress", function(e) { if(e.key === "Enter") login(); });
    passwordInput.addEventListener("keypress", function(e) { if(e.key === "Enter") login(); });

});
