import './styles/recovery.scss';

import { showSnack } from './commFuncts';

const API_URL_RECOVERY = "https://api.browserai.app/recover";

//Form Elements
const emailInput = document.querySelector('.email-input');
const loadingIcon = document.querySelector('.auth-loading');
const recoverBtn = document.querySelector('.recover-btn');

const emailFilter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

async function tryRecovery(email) {
    try {
        //Show loading indications
        loadingIcon.style.display = "block";
        recoverBtn.style.display = "none";

        const response = await fetch(API_URL_RECOVERY, {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({ "email": email })
        });
        if (response.ok) {
            showSnack(false, "You will receive an email with account recovery instructions shortly.", 8);
            //Redirect user to login after the snack message
            setTimeout(function () {
                window.location.href = "login";
            }, 8000);
        } else {
            if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else if (response.status === 404) {
                throw new Error("USER_NOT_FOUND");
            } else if (response.status === 403) {
                throw new Error("USER_BLOCKED");
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.status);
            }
        }
    } catch (e) {
        if (e.message === '500s') {
            showSnack(true, "Something went wrong in the server! Please try again later.", 4);
        } else if (e.message === "USER_NOT_FOUND") {
            showSnack(true, "This email is not registered, Please signup!", 6);
        } else if (e.message === "USER_BLOCKED") {
            showSnack(true, "This user is blocked, Please contact us via email to recover this account.", 6);
        } else {
            showSnack(true, "Something went wrong! Please try again later.", 4);
        }
    }
    //Hide loading indications
    loadingIcon.style.display = "none";
    recoverBtn.style.display = "block";
}

emailInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        recoverBtn.click();
    }
});

recoverBtn.addEventListener('click', () => {
    if (!emailFilter.test(emailInput.value)) {
        emailInput.focus();
        showSnack(true, "Please enter a valid email!", 3);
    } else {
        tryRecovery(emailInput.value.toLowerCase());
    }
});

function updateChatSample() {
    //Based on screen size removes last message from the sample chat demo
    if (window.innerHeight < 863) {
        //Remove last one element from smaple-chats
        const sampleChatBox = document.querySelector('.smaple-chats');
        sampleChatBox.lastElementChild.remove();
    }
}

document.addEventListener('DOMContentLoaded', function () {
    updateChatSample();
});

window.addEventListener('resize', function () {
    updateChatSample();
});