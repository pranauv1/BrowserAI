/***
This script used to access anything related to the tabs, such as 'activetabs', 'bookmark created', etc. 

However We're using this to call the API. Even if the user closes the popup the pending API calls (requested by user) will be executed here.
***/
const EXTENSION_VERSION = 1.0;
import { reqestForGeneration, deleteSessions } from "./apiReq.js";
import { getUserDetails, login, logout } from "./userAuth.js";

//Listening to message from popup and contentscript
chrome.runtime.onMessage.addListener(async function (message, sender, sendResponseBack) {
    //Messages from background scriptjs / popupjs can be received here
    if (!message || typeof message !== 'object' || !sender) {
        // Ignore messages that weren't sent by our content script or popup script.
        console.error("Action Error OR Sender Error: Ignoring Request.");
        return;
    }

    switch (message.action) {
        case 'callAPI': {
            await getUserLastMsg(message.tabID, message.content);
            break;
        } case 'authUser': {
            await getUser(message.explicit);
            break;
        } case 'logoutUser': {
            //Clear Cached user
            cachedUser = null
            chrome.storage.session.remove("user");
            await logout();
            break;
        } case 'loginUser': {
            await login(message.email, message.password);
            break;
        }
        case 'clearStorageSession': {
            //session clear requested by contentscript
            await clearSession(message.tabID);
            break
        }
    }

});

//caching user details, so that we don't need to call API everytime user opens popup
let cachedUser = null;
const cacheTimeMinutes = 28;

/***
   What is happening over the next few functions [CHATS SESSION STORAGE]?
   1: Validate the current tab's session (check if session exist & if exist check if last bot message is "bot_loading")
        1.1: Once validated we initiate the call
            ~ *** these calls will be qued to 'processQue'. cause user can request through multiple tabs at the same time
    
            QUE METHOD
            1.1.1: Add calls to the que array 'processQue'
            1.1.2: Once call has been executed, remove the first request from que
            1.1.3: Then check if the que still has any calls pending, if so process them till 'processQue' in empty       
            
   2: Call the API with tabID, user's message, content(ex: youtube_link, or body_text_of_page)

   3: Then we get response from 'callTheAI', and based on response.tabID we get storage.session and update the messages
        *** this is because if user requested through multiple tabs, the tabID will change. So the storage.session might be messed up.
        
    MESSAGE UPDATE METHOD
    3.1: since the storage.session does not have any update methods, we need to get all the messages from session
    3.2: then we need to remove the last message which contains 'bot_loadin'
    3.3: then create a new object with actual bot response, user's message, other details. And push that into local array (updatedMessagesList)
    3.4: and send that local array(updatedMessagesList) into session again
    
    Done!!!!
***/
let tabsThatRequestedAPI = [];//This array will contain tabs that called the API, so we can delete server session when user closes the tab

let isPopupOpen = true;
let processQue = [];
async function getUserLastMsg(tabID, content) {
    //GETTING USER'S LAST MESSAGE BASED ON PROVIDED tabID

    //1. Get the last messages from provided tab's session (if any)
    let sessionDetails = await chrome.storage.session.get(`${tabID}`);
    sessionDetails = sessionDetails[tabID];

    //Check if session is empty, will also get the last bot message and check if it's in loading state
    if (sessionDetails.messages == null && !sessionDetails.messages.at(-1).botMsg === "bot_loadin") {
        return;
    }

    let usersMessageToProcess = sessionDetails.messages.at(-1).userMsg;

    //1.1.1: Queuing up the calls
    processQue.push({ tabID: tabID, userMsg: usersMessageToProcess, content: content });

    //1.1: Initiate the call
    if (processQue.length == 1) {
        //IF there is the only one request in the que then process this request (this is the only request exist)
        processMessage(tabID, usersMessageToProcess, content);
    } else if (processQue.length > 8) {
        //Limiting que length to 8
        //When user reached que limit update the message
        setCustomErrorMessageToTab(tabID, "Too many requests in queue! Please try again shortly.", true);
    }

}

async function processMessage(tabID, usersMessageToProcess, content) {
    //PROCESSING MESSAGES + CONTENTS, AND  UPDATING SESSION.STORAGE

    //2: Calling AI API with user's message and the content
    let response = await callTheAI(tabID, usersMessageToProcess, content);
    if (response.tabID) {
        //Check if requested tab still exist in chrome.tabs
        chrome.tabs.get(response.tabID).then(async (tab) => {
            //TAB EXIST SO UPDATE SESSION AND REFRESH UI

            //3.1: getting messages from session based on provide tabID from 'response' and appending them into local array(updatedMessagesList)
            let sessionDetails = await chrome.storage.session.get(`${response.tabID}`);
            sessionDetails = sessionDetails[response.tabID];
            let updatedMessagesList = [];
            sessionDetails.messages.forEach((message) => {
                updatedMessagesList.push(message);
            });

            //3.2: removing last message from updatedMessagesList, which contains 'bot_loadin'.
            updatedMessagesList.pop();
            //3.3: now creating a new object with 'botMsg' being actual response from AI, and other details being the last message details from session
            //     and pushing that to the updatedMessagesList
            updatedMessagesList.push({ botMsg: response.replay, isError: response.isError, userMsg: sessionDetails.messages.at(-1).userMsg });

            let finalObjForSession = {};
            finalObjForSession[response.tabID] = { messages: updatedMessagesList, selectedLang: sessionDetails.selectedLang };

            //3.4: setting that updatedMessagesList into session with tabID
            await chrome.storage.session.set(finalObjForSession);

            //Once session updated, we need to indicate popup. So we will send a message asking for a UIRefresh
            //If popup is open then reqest for the UI refresh    
            if (isPopupOpen) {
                await chrome.runtime.sendMessage({ action: "refreshUI", firstTime: false, tabid: response.tabID });
            }
        }).catch((error) => {
            //Tab does not exist anymore
            console.error('Error Fetching Tab:', error);
            setCustomErrorMessageToTab(tabID, "Something went wrong! Try again by opening in a new tab please.", true);
        });
    } else {
        //if tab id not found (likely somthing is messed up in server) ask the user to open in a new tab
        console.error("TabID Not Found: " + response);
        if (isPopupOpen) {
            await chrome.runtime.sendMessage({ action: "showSnack", isError: true, message: "Something went wrong! Try again by opening in a new tab please.", seconds: 6, closePop: false });
        }
    }
}

async function callTheAI(tabID, userMessage, content) {
    //Getting chat history
    let sessionDetails = {};
    sessionDetails = await chrome.storage.session.get(`${tabID}`);
    sessionDetails = sessionDetails[tabID];
    let chatHistory = sessionDetails.messages;
    //CREATE A FINAL JSON OBJECT TO SEND TO THE API
    let jsonDataToProcess = { "tabID": tabID, "userMessage": userMessage, "content": content, chatHistory: chatHistory };

    //CALLING THE AI AND RETURNING THE RESULTS

    //Limiting payload size
    let paySize = new TextEncoder().encode(JSON.stringify(jsonDataToProcess)).length;
    let kiloBytes = paySize / 1024;
    let jsonDataReceived = {};
    if (kiloBytes > 20000) {
        //Limited to 20MB
        setCustomErrorMessageToTab(tabID, "Payload is too large! Please try with a new site or try clearing chats.", true);
        return;
    } else {
        //Here we are calling the AI
        //Adding this tabid to 'tabsThatRequestedAPI'
        if (!tabsThatRequestedAPI.includes(tabID)) {
            tabsThatRequestedAPI.push(tabID);
        }

        await reqestForGeneration(jsonDataToProcess).then(async function (data) {
            jsonDataReceived = { "tabID": data.tabID, "replay": data.replay, "isError": data.isError };
            if (data.balance != null) {
                if (isPopupOpen) {
                    //Update token remaing balance in the UI
                    await chrome.runtime.sendMessage({ action: "updateBalance", balance: data.balance.toLocaleString('en') });
                }
                if (cachedUser) {
                    //Update the cache balance
                    cachedUser.balance = data.balance.toLocaleString('en');
                    //Add the updated cache to chrome storage
                    chrome.storage.session.set({ "user": cachedUser });
                    //delete the cache
                    chrome.alarms.create("deleteCacheUser", { delayInMinutes: cacheTimeMinutes });
                }
            }
            //1.1.2: Removing first call from que
            processQue.shift();
            //1.1.3: Checking the que
            finishTheQue();
        }).catch(function (errAsJson) {
            //This 'errAsJson' will be prepared and returned by apiReq.js
            //And this 'errAsJson' will be directly can appended to the storage.session
            jsonDataReceived = errAsJson;
            //1.1.2: Removing first call from que
            processQue.shift();
            //1.1.3: Checking the que
            finishTheQue();
        });
    }
    return jsonDataReceived;
}

function finishTheQue() {
    //1.1.3: Checking the que, if que is not empty process the first request in the que
    if (processQue.length != 0) {
        processMessage(processQue[0].tabID, processQue[0].userMsg, processQue[0].content);
    }
}

async function getUser(explicit) {
    //get cached user from storage
    const cachedUserStorage = await chrome.storage.session.get("user");
    cachedUser = cachedUserStorage.user;
    if (!cachedUser || explicit) {
        //Cache expired/empty or user askes for a explicit refresh, so call API
        try {
            const response = await getUserDetails(explicit);
            const balance = response.balance;
            const formattedBalance = balance.toLocaleString('en');
            //Updating user info in popup

            await chrome.runtime.sendMessage({ action: "userDetails", balance: formattedBalance, userName: response.userName });

            //Showing a snack message (indicating refreshed)
            await chrome.runtime.sendMessage({ action: "showSnack", isError: false, message: `Hey ${response.userName}! Good to see you 👋`, seconds: 3 });


            //Setting cache
            cachedUser = { balance: formattedBalance, userName: response.userName };
            //Add the cache to chrome storage
            chrome.storage.session.set({ "user": cachedUser });
            //Delete cache after n minutes
            chrome.alarms.create("deleteCacheUser", { delayInMinutes: cacheTimeMinutes });
        } catch (e) {
            if (e.message === "Ref_Token_Expired") {
                //Force Login Screen
                await chrome.runtime.sendMessage({ action: "showLogin", tokenExpired: true });
                //Remove cached user
                cachedUser = null;
                chrome.storage.session.remove("user");
            } else if (e.message === "Ref_Token_Error") {
                //Force Login Screen
                await chrome.runtime.sendMessage({ action: "showLogin", tokenExpired: false });
                cachedUser = null;
                chrome.storage.session.remove("user");
            } else if (e.message === "User_Blocked") {
                await chrome.runtime.sendMessage({ action: "showSnack", isError: true, message: "Your account is blocked! Please contact us to sort it out.", seconds: 5, closePop: true });
            } else {
                await chrome.runtime.sendMessage({ action: "showSnack", isError: true, message: e.message, seconds: 5, closePop: true });
            }
        }
    } else {
        //Using cached user details
        await chrome.runtime.sendMessage({ action: "userDetails", balance: cachedUser.balance, userName: cachedUser.userName });
    }
}

async function clearSession(tabID) {
    /*Contentscript will request to clear storage.session, so we need to delete here.
        USE CASES
            - User is on youtube and video is changed, contentscript will request for a  session clear
    */
    //Delete session
    await chrome.storage.session.remove(`${tabID}`);
    //If popup is open then reqest for the UI refresh    
    if (isPopupOpen) {
        await chrome.runtime.sendMessage({ action: "refreshUI", firstTime: true });
    }
}

//Set custom messages to the tab based on tabID -> eg: used to set que limit message 
async function setCustomErrorMessageToTab(tabID, errMessage, isError) {
    //getting messages from session based on provide tabID and appending them into local array(updatedMessagesList)
    let sessionDetails = await chrome.storage.session.get(`${tabID}`);
    sessionDetails = sessionDetails[tabID];

    let updatedMessagesList = [];
    sessionDetails.messages.forEach((message) => {
        updatedMessagesList.push(message);
    });

    //removing last message from updatedMessagesList, which contains 'bot_loadin'.
    updatedMessagesList.pop();
    //now creating a new object with 'botMsg' being an error, and other details being the last message details from session
    //     and pushing that to the updatedMessagesList
    updatedMessagesList.push({ botMsg: errMessage, isError: isError, userMsg: sessionDetails.messages.at(-1).userMsg });

    let finalObjForSession = {};
    finalObjForSession[tabID] = { messages: updatedMessagesList, selectedLang: sessionDetails.selectedLang };

    //setting that updatedMessagesList into session with tabID
    await chrome.storage.session.set(finalObjForSession);

    //Once session updated, we need to indicate popup. So we will send a message asking for a UIRefresh
    //If popup is open then reqest for the UI refresh    
    if (isPopupOpen) {
        await chrome.runtime.sendMessage({ action: "refreshUI", firstTime: false, tabid: tabID });
    }
}

//Detecting if pop has been closed or opened
chrome.runtime.onConnect.addListener(function (port) {
    if (port.name === "popup") {
        isPopupOpen = true;
        port.onDisconnect.addListener(function () {
            isPopupOpen = false;
        });
    }
});

//Detecting if tab is closing
chrome.tabs.onRemoved.addListener(function (tabid, removed) {
    //IF tab is closed, then request for a server side session deletion
    tabsThatRequestedAPI.forEach((tabID) => {
        if (tabID === tabid) {
            //Calling delete only if this tab has requested for API calls previously
            deleteSessions(tabid);
            //Removing tabid from array
            tabsThatRequestedAPI.splice(tabsThatRequestedAPI.indexOf(tabid), 1);
        }
    });
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "deleteCacheUser") {
        chrome.storage.session.remove("user");
        //remove alarm
        chrome.alarms.clear("deleteCacheUser");
    }
});

//Reload all the tabs when the extension is installed or updated
chrome.runtime.onInstalled.addListener(function (details) {
    if (details.reason == "install" || details.reason == "update") {
        chrome.tabs.query({ currentWindow: true }, function (tabs) {
            for (var i = 0; i < tabs.length; i++) {
                chrome.tabs.reload(tabs[i].id);
            }
        });
    }
});

//Connect with landing page to check if user has extension installed
chrome.runtime.onMessageExternal.addListener(
    function (request, sender, sendResponse) {
        if (request) {
            if (request.message) {
                if (request.message == "version") {
                    sendResponse({ version: EXTENSION_VERSION });
                }
            }
        }
        return true;
    });