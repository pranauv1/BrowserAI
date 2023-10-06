import { getCookieValue, refreshAccessToken } from "./userAuth.js";
const URL = 'https://api.browserai.app/';

async function postData(jsonData) {
    try {
        const jwtAccToken = await getCookieValue('access_token_cookie');
        const response = await fetch(URL + jsonData.content.req_type, {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "same-origin",
            headers: {
                'Authorization': 'Bearer ' + jwtAccToken,
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
            body: JSON.stringify(jsonData),
        });
        if (response.ok) {
            return response.json();
        } else if (response.status === 401) {
            //Ref token might be expired
            throw new Error(401);
        } else if (response.status >= 500 && response.status < 600) {
            console.error(`Server Error: ${response.statusText}`);
            throw new Error('500s');
        } else {
            console.error(`Request Failed: ${response.statusText}`);
            throw new Error('Request Failed');
        }
    } catch (e) {
        if (e.message == 401 || e.message == "Cookie not found") {
            //Access Token might be expired, try refreshing with refresh token
            try {
                console.info("[Auth Info] Access Token Failed! Trying Refresh Token.");
                await refreshAccessToken();// Refresh the access token
            } catch (e) {
                //refresh_token_cookie not found or expired, user should be logged out
                if (e.message === "Ref_Token_Expired" || e.message === "Ref_Token_Not_Found" || e.message == "Ref_Token_Error") {
                    throw new Error('Ref_Token_Expired');
                } else {
                    await chrome.runtime.sendMessage({ action: "showSnack", isError: true, message: "Something went wrong!", seconds: 5, closePop: true });
                }
            }
            return await postData(jsonData);//Call same function again
        } else if (e.message == '500s') {
            throw new Error('Server error');
        } else {
            throw new Error(e.message);
        }
    }

}

export async function reqestForGeneration(jsonData) {
    const timeoutMilliseconds = 90000; //1.5 Mins
    createTimout(timeoutMilliseconds);
    let postDataPromise = postData(jsonData);

    // Start the timer after the postDataPromise is resolved
    let timeoutPromise = new Promise((resolve, reject) => {
        setTimeout(reject, timeoutMilliseconds, new Error('Request timed out'));
    });

    try {
        return await Promise.race([postDataPromise, timeoutPromise]);
    } catch (err) {
        if (err.message === 'Request timed out') {
            throw { "tabID": jsonData.tabID, "replay": "Request timed out, Please try again!", "isError": true };
        } else if (err.message === "Ref_Token_Expired") {
            await chrome.runtime.sendMessage({ action: "showLogin", tokenExpired: true });
            chrome.storage.session.remove("user");
            throw { "tabID": jsonData.tabID, "replay": "Your session expired while processing! Please try again.", "isError": true };
        } else if (err.message === 'Server error') {
            throw { "tabID": jsonData.tabID, "replay": "Something went wrong is the server! Please try again in a while.", "isError": true };
        } else {
            throw { "tabID": jsonData.tabID, "replay": "Something went wrong! Please try again in a while.", "isError": true };
        }
    }
}


export function deleteSessions(tabID) {
    postData({ "tabID": tabID, "content": { req_type: "delete_embeddings" } });
}

const checkTimeoutInMinutes = 0.3;
function createTimout(timeoutMilliseconds) {
    /*Chrome extension goes inactive after a few seconds (min 20 seconds).
    Hence the timeout cannot be catched in the fetch method since timeout is 1.5 mins,
    So we store the timeout in storage and check it every 0.3 mins (every 18 seconds).
    */
    //1. Adding the timout to storage
    chrome.storage.session.set({ "reqTimeout": timeoutMilliseconds });
    //2. Creating alarm to check after 0.3 mins (18 seconds)
    chrome.alarms.create("updateTimeout", { delayInMinutes: checkTimeoutInMinutes });
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === "updateTimeout") {
        let timeoutStored = await chrome.storage.session.get("reqTimeout");
        timeoutStored = timeoutStored.reqTimeout;
        if (timeoutStored > 0) {
            //The timout is not expired
            //3. Now update the stored timeout by reducing it by 0.3 mins (18 seconds) 
            chrome.storage.session.set({ "reqTimeout": timeoutStored - checkTimeoutInMinutes * 60 * 1000 });
            //4. Update the alarm (This loop will continue until the stored timeout is expired)
            //create the same alarm again
            chrome.alarms.create("updateTimeout", { delayInMinutes: checkTimeoutInMinutes });
        } else {
            //The timout is expired
            //delete the timeout
            chrome.storage.session.remove("reqTimeout");
            //clear the alarm
            chrome.alarms.clear("updateTimeout");
        }
    }
});