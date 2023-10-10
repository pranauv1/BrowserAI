import './styles/signup.scss';
import { showSnack } from './commFuncts';

const API_URL = "https://api.browserai.app";
const API_URL_GOOGLE_CALLBACK = "https://api.browserai.app/auth/google/callback";

import googleIcon from './assets/google.png';

const googleLogo = document.getElementById('g-logo');
googleLogo.src = googleIcon;

//Form Elements
const emailInput = document.querySelector('.email-input');
const nameInput = document.querySelector('.name-input');
const passInput = document.querySelector('.password-input');
const loadingIcon = document.querySelector('.auth-loading');
const signupBtn = document.querySelector('.sign-up-btn');

const emailFilter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
const passwordFilter = /^(?=.*[0-9])(?=.*[a-z]).*$/;

async function trySignup(email, password, name) {
    try {
        //Show loading indications
        loadingIcon.style.display = "block";
        signupBtn.style.display = "none";

        const response = await fetch(API_URL + "/signup", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({ "email": email, "password": password, "name": name })
        });
        if (response.ok) {
            //Call account page
            window.location.href = "account";
        } else {
            if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else if (response.status === 409) {
                throw new Error('USER_EXIST');
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.status);
            }
        }
    } catch (e) {
        if (e.message === '500s') {
            showSnack(true, "Something went wrong in the server! Please try again later.", 4);
        } else if (e.message === "USER_EXIST") {
            showSnack(true, "User already exist! Please try logging in.", 4);
        } else {
            showSnack(true, "Something went wrong! Please try again later.", 4);
        }
        //Hide loading indications
        loadingIcon.style.display = "none";
        signupBtn.style.display = "block";
    }
}

signupBtn.addEventListener('click', () => {
    showSnack(true, "Signups are temporarily disabled! Please try again in a while.", 6);

    /*if (!emailFilter.test(emailInput.value)) {
        emailInput.focus();
        showSnack(true, "Please enter a valid email!", 3);
    } else if (nameInput.value.length <= 3 || nameInput.value.length >= 10) {
        nameInput.focus();
        showSnack(true, "Name should be between 4 and 10 characters.", 5);
    } else if (passInput.value.length <= 5 || !passwordFilter.test(passInput.value)) {
        passInput.focus();
        showSnack(true, "Password should contain atleast 6 characters including atleaset 1 digit.", 5);
    } else {
        trySignup(emailInput.value.toLowerCase(), passInput.value, nameInput.value);
    }*/
});


//Google oAuth
const gSignInBtn = document.querySelector('.g-sign-up-btn');
gSignInBtn.addEventListener('click', async () => {
    showSnack(true, "Google signups are temporarily disabled! Please try again in a while.", 6);

    //Get google client_id
   /* const response = await fetch(API_URL + "/auth/google", {
        method: "GET",
    });
    if (response.ok) {
        const data = await response.json();
        try {
            // Google's OAuth 2.0 endpoint for requesting an access token
            var oauth2Endpoint = 'https://accounts.google.com/o/oauth2/v2/auth';

            // Create <form> element to submit parameters to OAuth 2.0 endpoint.
            var form = document.createElement('form');
            form.setAttribute('method', 'GET'); // Send as a GET request.
            form.setAttribute('action', oauth2Endpoint);

            // Parameters to pass to OAuth 2.0 endpoint.
            var params = {
                'client_id': data.client_id,
                'redirect_uri': API_URL_GOOGLE_CALLBACK,
                'response_type': 'code',
                'scope': 'https://www.googleapis.com/auth/drive.metadata.readonly',
                'include_granted_scopes': 'true',
                'state': 'pass-through value'
            };

            // Add form parameters as hidden input values.
            for (var p in params) {
                var input = document.createElement('input');
                input.setAttribute('type', 'hidden');
                input.setAttribute('name', p);
                input.setAttribute('value', params[p]);
                form.appendChild(input);
            }

            // Add form to page and submit it to open the OAuth 2.0 endpoint.
            document.body.appendChild(form);
            form.submit();

        } catch (e) {
            console.error('Error during Google OAuth:', e);
            showSnack(true, 'Something went wrong! Please try again later.', 4);
        }
    } else {
        console.error('Google oAuth Client ID Failed:', response.statusText);
        showSnack(true, 'Something went wrong! Please try again later.', 4);
    }*/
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