//Snackbar
const snackMessage = document.querySelector('.snack-msg');
var hideSnackTimer;
function showSnack(isError, message, duration) {
    clearTimeout(hideSnackTimer);
    if (isError) {
        snackMessage.style.color = "#efeff3";
        snackMessage.style.backgroundColor = "#ff7070";
    } else {
        snackMessage.style.color = "#efeff3";
        snackMessage.style.backgroundColor = "#6b8afd";
    }
    snackMessage.innerText = message;
    snackMessage.style.display = "block";
    hideSnackTimer = setTimeout(() => {
        snackMessage.style.display = "none";
    }, duration * 1000);
}

export {showSnack};