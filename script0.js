
function openLetter() {

    const envelope = document.querySelector(".envelope");

    envelope.classList.add("open");

    setTimeout(function() {

        document.getElementById("opening").style.display = "none";

        document.getElementById("birthday").style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 600);

}
