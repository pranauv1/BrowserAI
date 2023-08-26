const passInput = document.querySelector('.password-input');
const loginBtn = document.querySelector('.login-btn');


loginBtn.addEventListener('click', async function () {
    if (passInput.value.length != 0) {
        const response = await fetch(`/admin_login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                password: passInput.value
            }),
        });
        if (response.ok) {
            window.location.href = '/';
        } else if (response.status == 401) {
            alert('Wrong Password!');
        } else {
            alert('Something went wrong.');
            console.error(response.status);
        }
    }
});
