const URL = 'http://127.0.0.1:5500';

// Function to retrieve the value of a specific cookie
export function getCookieValue(cookieName) {
    return new Promise((resolve, reject) => {
        chrome.cookies.get({ url: URL, name: cookieName }, function (cookie) {
            if (cookie) {
                resolve(cookie.value);
            } else {
                reject(new Error('Cookie not found'));
            }
        });
    });
}

export async function refreshAccessToken() {
    try {
        const jwtRefToken = await getCookieValue('refresh_token_cookie');
        const response = await fetch(URL + "/refresh", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                'Authorization': 'Bearer ' + jwtRefToken,
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
        });
        if (!response.ok) {
            if (response.status === 401) {
                //Ref token might be expired
                throw new Error("Ref Token Expired");
            } else {
                throw new Error(response.statusText);
            }
        }
    } catch (e) {
        if (e.message == "Cookie not found") {
            console.info(`[Auth Info] Ref Token Not found!`);
            throw new Error("Ref_Token_Not_Found");
        } else if (e.message == "Ref Token Expired") {
            console.info(`[Auth Info] Ref Token Expired!`);
            throw new Error("Ref_Token_Expired");
        } else if (e.message == "Failed to fetch") {
            throw new Error("Network_Error");
        } else {
            console.error(e.message);
            throw new Error("Ref_Token_Error");
        }
    }
}

async function callRoot() {
    try {
        const jwtAccToken = await getCookieValue('access_token_cookie');
        const response = await fetch(URL + "/", {
            method: "GET",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                'Authorization': 'Bearer ' + jwtAccToken,
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
        });
        if (response.ok) {
            return response.json();
        } else {
            if (response.status === 401) {
                //try refreshing token
                throw new Error(401);
            } else if (response.status === 403) {
                throw new Error(403);
            } else if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.statusText);
            }
        }
    } catch (e) {
        if (e.message === "Cookie not found") {
            console.info('[Auth Info] Access token not found!');
            throw new Error("Access_Token_Not_Found");
        } else if (e.message == 401) {
            throw new Error("Access_Token_Expired");
        } else if (e.message == 403) {
            throw new Error("User_Blocked");
        } else if (e.message === '500s') {
            throw new Error("Server has a problem! Please try again in a while.");
        } else if (e.message == 'Failed to fetch') {
            throw new Error("Something went wrong! Please check your internet connection.");
        } else {
            throw new Error("Something went wrong! Please try again in a while.");
        }
    }
}

export async function getUserDetails(explicit) {
    if (explicit) {
        //Explicitly refresh Access token and get user
        try {
            await refreshAccessToken();
        } catch (e) {
            if (e.message === "Ref_Token_Expired") {
                throw new Error('Ref_Token_Expired');
            } else if (e.message === "Network_Error") {
                throw new Error('Something is wrong! Please check your internet connection.');
            } else {
                throw new Error('Ref_Token_Error');
            }
        }

        //Get user details
        try {
            return await callRoot();
        } catch (e) {
            if (e.message === "Access_Token_Not_Found" || e.message === "Access_Token_Expired") {
                //Just refreshed the access token, something is wrong
                throw new Error('Something went wrong! Please remove extension and add again.');
            } else {
                throw new Error(e.message);
            }
        }
    } else {
        //Just get the user
        try {
            return await callRoot();
        } catch (e) {
            if (e.message === "Access_Token_Not_Found" || e.message === "Access_Token_Expired") {
                console.info("[Auth Info] Access Token Failed! Trying Refresh Token.");
                //Try refreshing user
                return getUserDetails(true);
            } else {
                throw new Error(e.message);
            }
        }
    }
}

export async function login(email, password) {
    try {
        const response = await fetch(URL + "/login", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({ "email": email, "password": password })
        });
        if (response.ok) {
            const res = await response.json();
            const formattedBalance = res.balance.toLocaleString('en');
            await chrome.runtime.sendMessage({ action: "logginAccessed", isSuccess: true, balance: formattedBalance, userName: res.userName });

            //Setting cache
            const cachedUser = { balance: formattedBalance, userName: res.userName };
            //Add the cache to chrome storage
            chrome.storage.session.set({ "user": cachedUser });
            //Delete cache after n minutes
            chrome.alarms.create("deleteCacheUser", { delayInMinutes: 28 });
        } else {
            if (response.status >= 500 && response.status < 600) {
                console.error(`Server Error: ${response.statusText}`);
                throw new Error('500s');
            } else if (response.status === 401) {
                throw new Error("Invalid_Credentials");
            } else if (response.status === 403) {
                throw new Error("User_Blocked");
            } else {
                console.error(`Request Failed: ${response.statusText}`);
                throw new Error(response.statusText);
            }
        }
    } catch (e) {
        let errorMsg;
        //Update UI
        if (e.message == 'Failed to fetch') {
            errorMsg = 'Something is wrong! Please check your internet connection.';
        } else if (e.message === '500s') {
            errorMsg = 'Server has a problem! Please try again in a while.';
        } else if (e.message === "Invalid_Credentials") {
            errorMsg = 'Your email and password do not match! Please try again.';
        } else if (e.message === "User_Blocked") {
            errorMsg = 'Your account is blocked! Please contact us to sort it out.';
        } else {
            errorMsg = 'Something went wrong! Please try again in a while.';
        }
        await chrome.runtime.sendMessage({ action: "logginAccessed", isSuccess: false, message: errorMsg });
    }
}

export async function logout() {
    const response = await fetch(URL + "/logout", {
        method: "POST",
        mode: "cors",
        cache: "no-cache",
        credentials: "same-origin",
        headers: {
            "Content-Type": "application/json; charset=utf-8",
        },
        redirect: "follow",
        referrerPolicy: "no-referrer"
    });
    if (response.ok) {
        //Force Login Screen
        await chrome.runtime.sendMessage({ action: "showLogin" });
    } else {
        await chrome.runtime.sendMessage({ action: "showSnack", isError: true, message: 'Something went wrong! Please try again in a while.', seconds: 3 });
    }
}