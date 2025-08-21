const validUsername = "vyshu";
const validPassword = "password123";

function validateLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === validUsername && password === validPassword) {
        alert("Congratulations!");
        document
    } else {
        alert("Invalid username or password.");
    }
}

