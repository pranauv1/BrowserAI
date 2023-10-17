import './styles/reset.scss';
import { showSnack } from './commFuncts';

const API_URL = "https://api.browserai.app";

//To validate session in url
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

const passInput = document.querySelector('.password-input');
const submitBtn = document.querySelector('.submit-btn');
const loadingIndication = document.querySelector('.auth-loading');
const passwordFilter = /^(?=.*[0-9])(?=.*[a-z]).*$/;

passInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        submitBtn.click();
    }
});

submitBtn.addEventListener('click', async () => {
    if (passInput.value.length <= 5 || !passwordFilter.test(passInput.value)) {
        passInput.focus();
        showSnack(true, "Password should contain atleast 6 characters including atleaset 1 digit.", 5);
    } else {
        //show loading indications
        submitBtn.style.display = 'none';
        loadingIndication.style.display = 'block';
        try {
            const res = await fetch(API_URL + "/reset-password", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                redirect: "follow",
                referrerPolicy: "no-referrer",
                body: JSON.stringify({ "password": passInput.value, "token": getParameterByName('reset_token') })
            });
            if (res.ok) {
                window.location.href = "login";
            } else if (res.status === 498) {
                throw new Error("TOKEN_EXPIRED")
            } else {
                console.error(`Request Failed: ${res.statusText}`);
                throw new Error("err")
            }
        } catch (e) {
            if (e.message === "TOKEN_EXPIRED") {
                showSnack(true, "Token expired. Please request again for a password rest.", 8);
            } else {
                showSnack(true, "Something went wrong. Please try again.", 5);
            }
        }
        //hide loading indications
        submitBtn.style.display = 'block';
        loadingIndication.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', async () => {
    const sessionID = getParameterByName('reset_token');
    if (sessionID == null || sessionID.length < 20) {
        window.location.href = "login";
    }
});