const emailField = document.querySelector('.search-email');
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', function () {
    if (emailField.value.length != 0) {
        window.location.href = `/usr/${emailField.value}`;
        emailField.value = "";
    }
});

const logoutBtn = document.querySelector('.logout-btn');

logoutBtn.addEventListener('click', function () {
    fetch(`/admin_logout`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    window.location.href = '/login';
});