
function unlockPage() {

    const enteredCode =
        document.getElementById("secretCode").value;

    const correctCode = "29122022";

    if (enteredCode === correctCode) {

        window.location.href = "secret.html";

    } else {

        document.getElementById("errorMessage").innerText =
            "Oops! Wrong code, my love! Try again ❤️";

    }
}
