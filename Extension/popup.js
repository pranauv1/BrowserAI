/***
This script used to do anything within the extension it self.

Due to storage.session's limitaions had to call 'updateMessagesUI' function multiple times, so code might be a little confusing!!!

The 'getSiteDetails' has a hell a lot of IF ELSE statements bear with it, There is no other easy way to validete contents on the page :(
***/

//buttons
const changeLangBtn = document.querySelector('.chng-lang-btn');
const langDropdown = document.querySelector('.lang-dropdown');
const languages = document.querySelectorAll('.lang');
const menuBtn = document.querySelector('.menu-btn');
const menuDropdown = document.querySelector('.menu-dropdown');
const clearChatBtn = document.querySelector('.clear-chat');
const refreshBtn = document.querySelector('.refresh-btn');
const usageBtn = document.querySelector('.usage-btn');
const logoutBtn = document.querySelector(".logout-btn");
let selectedLang = 'English';
const messageInput = document.querySelector('.user-msg-in');
const sendMsgBtn = document.querySelector('.send-msg-btn');
const loadingRing = document.querySelector('.loader-ring');
const fileInput = document.querySelector('#fileInput');
let PDFFile;

//Snackbar
const snackbar = document.querySelector('#snackbar');
const snackMsg = document.querySelector('.snack-msg');

//ACCOUNT Details + AUTH Elements
const tokensLeftDiv = document.querySelector('.tokens-left');
const homeScreen = document.querySelector("#home-screen");
const loadingScreen = document.querySelector("#loading-screen");
const loginScreen = document.querySelector("#login-screen");
const loginBtn = document.querySelector('.login-btn');
const loginLoadingRing = document.querySelector('.login-loading');
const forgotPassBtn = document.querySelector('.forgot-pass');
const signupBtn = document.querySelector('.signup-btn');
const emailInput = document.querySelector('.login-input-email');
const passwordInput = document.querySelector('.login-input-password');
const emailFilter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
const passwordFilter = /^(?=.*[0-9])(?=.*[a-z]).*$/;
let isLowBalance = false;

//The no-messages placeholder
const noMsgBox = document.querySelector('#no-msg-box');
//The chatbox (a.k.a messages holder)
const chatMessagesBox = document.querySelector('#chatbox');
const chatboxHeight = 350;
//is ai response loading
let isLoading = false;
let disableInputs = false;

let requestType = "";
let messageToPutOnUI = "";

//Current tab/site details
let queryOptions = { currentWindow: true, active: true };
let currentTabURL = "";
let currentTabID = "";

let urlObj = "";
let isTabLoaded = false;
let isSessionEmpty = true;
//when couldn't connect with contentScript set 'noContentScript=true'
noContentScript = false;

function showLoadingScreen() {
    loginScreen.style.animation = "fade-out 0.3s ease-out";
    loginScreen.style.display = "none";
    homeScreen.style.animation = "fade-out 0.3s ease-out";
    homeScreen.style.display = "none";
    loadingScreen.style.animation = "fade-in 0.6s ease-in";
    loadingScreen.style.display = "block";
}

async function showHomeScreen() {
    loginScreen.style.animation = "fade-out 0.3s ease-out";
    loginScreen.style.display = "none";
    loadingScreen.style.animation = "fade-out 0.3s ease-out";
    loadingScreen.style.display = "none";
    homeScreen.style.animation = "fade-in 0.6s ease-in";
    homeScreen.style.display = "block";
    messageInput.focus();
}

function showLoginScreen() {
    homeScreen.style.animation = "fade-out 0.3s ease-out";
    homeScreen.style.display = "none";
    loadingScreen.style.animation = "fade-out 0.3s ease-out";
    loadingScreen.style.display = "none";
    loginScreen.style.animation = "fade-in 0.6s ease-in";
    loginScreen.style.display = "block";
}

async function tryLogin() {
    if (emailInput.value.length == 0) {
        emailInput.focus();
        showSnackbar(true, "Email cannot be empty!", 3);
    } else if (!emailFilter.test(emailInput.value)) {
        emailInput.focus();
        showSnackbar(true, "Please enter a valid email!", 3);
    } else if (passwordInput.value.length <= 5) {
        passwordInput.focus();
        showSnackbar(true, "Password should contain atleast 6 characters!", 3);
    } else if (!passwordFilter.test(passwordInput.value)) {
        passwordInput.focus();
        showSnackbar(true, "Password should contain lowercase letters and atleast 1 digit!", 4);
    } else {
        //show loading indications
        loginBtn.style.animation = "fade-out 0.3s ease-out";
        loginBtn.style.display = "none";
        loginLoadingRing.style.animation = "fade-in 0.3s ease-in";
        loginLoadingRing.style.display = "block";
        await chrome.runtime.sendMessage({ action: "loginUser", email: emailInput.value, password: passwordInput.value });//<- this will send a response back (Listen to 'logginAccessed' message from background.js)
    }
}
loginBtn.addEventListener('click', async function () {
    tryLogin();
});
passwordInput.addEventListener('keypress', function (e) {
    if (e.key == 'Enter' || e.keyCode == 13) {
        tryLogin();
    }
});

forgotPassBtn.addEventListener('click', function () {
    const forgotPassURL = "https://browserai.app/recovery";
    chrome.tabs.create({ url: forgotPassURL });
});
signupBtn.addEventListener('click', function () {
    const signupURL = "https://browserai.app/signup";
    chrome.tabs.create({ url: signupURL });
});

let timer;
function showSnackbar(error, message, seconds) {
    if (timer) {
        clearTimeout(timer);
    }
    snackMsg.innerText = message;
    if (error) {
        snackMsg.style.backgroundColor = "var(--redColor)";
    } else {
        snackMsg.style.backgroundColor = "var(--blueColor)";
    }

    const animationDuration = 0.4;
    snackMsg.style.animation = `snack-fade-in ${animationDuration}s ease-in forwards`;
    snackbar.style.display = "flex";
    timer = setTimeout(function () {
        snackMsg.style.animation = `snack-fade-out ${animationDuration}s ease-out backwards`;
        snackMsg.addEventListener("animationend", function () {
            snackbar.style.display = "none";
            timer = null;
        }, { once: true });
    }, seconds * 1000 - (animationDuration * 500));
}

async function sendMsgToContentScript(detailToRetrieve, otherDetails) {
    let [tab] = await chrome.tabs.query(queryOptions);
    switch (detailToRetrieve) {
        case 'isSiteLoaded': {
            const response = await chrome.tabs.sendMessage(currentTabID, { action: 'isSiteLoaded' });
            return response.isLoaded;
        }
        case 'storeMyTabID': {
            await chrome.tabs.sendMessage(currentTabID, { action: 'storeMyTabID', tabID: currentTabID });
        }
        case 'getCurrentContentAsText': {
            if (isTabLoaded) {
                const response = await chrome.tabs.sendMessage(currentTabID, { action: 'getCurrentContentAsText' });
                return response.bodyText;
            }
        } case 'getYTVideoDetails': {
            //Caution -> This method only works for 'www.youtube.com/watch?v=ididid'
            if (isTabLoaded) {
                const response = await chrome.tabs.sendMessage(currentTabID, { action: 'getYTVideoDetails' });
                return response;
            }
        } case 'getGmailMessages': {
            //Caution -> This method only works for 'www.mail.google.com'
            if (isTabLoaded) {
                const response = await chrome.tabs.sendMessage(currentTabID, { action: 'getGmailMessages' });
                return response.gmailMessages;
            }
        }
        default: return;
    }
}

async function displayMessages(firstTimeFetching, messages) {
    /*Replace all the '/n' in user message with a 'br'*/
    messages.forEach(function (message) {
        message.userMsg = message.userMsg.replace(/\n/g, '<br>');
    });

    /*** 
    A ton of of IF ELSE used below, had no other options :(
    !Proceed with caution!
    ***/
    let formedMessages = "";
    let chatbubbleColor = 'var(--lightBlackColor)';

    if (firstTimeFetching) {
        // if fetching for the first time in this tab, then insert all messages into chatbox

        messages.forEach(async (message) => {

            //error color handling
            if (message.isError) {
                //IF message == error (AI has an error), change the chat bubble color to red
                chatbubbleColor = 'var(--redColor)';
            } else {
                //else message is not error (AI has no error), change the chat bubble color back to default lightblackcolor
                chatbubbleColor = 'var(--lightBlackColor)';
            }
            //loading dots handling
            if (message.botMsg == "bot_loadin") {
                //update lodaing state
                isLoading = true;
                //If message is loading then display loadingDots along with user message
                formedMessages = `<li class="usr-msg">${message.userMsg}</li>
                <li class="ai-msg" style="background-color: ${chatbubbleColor}"><loadingdots-></loadingdots-></li>`;

            } else if (message.botMsg == "_interrupted_") {
                //if message is interrupted, replace last 'bot_loadin' with interrupted message
                formedMessages = `<li class="usr-msg">${message.userMsg}</li>
                <li class="ai-msg" style="background-color: ${chatbubbleColor}">Message Interrupted :(</li>`;
            } else {
                //if message is not loading, replace last 'bot_loadin' with bot message
                formedMessages = `<li class="usr-msg">${message.userMsg}</li>
                <li class="ai-msg" style="background-color: ${chatbubbleColor}">${message.botMsg}</li>`;
            }

            //insert messages into chatbox
            chatMessagesBox.insertAdjacentHTML('beforeend', formedMessages);
        });
    } else {
        // if NOT fetching for the first time in this tab, then insert the last message into chatbox

        //error color handling
        if (messages.at(-1).isError) {
            //IF message == error (AI has an error), change the chat bubble color to red
            chatbubbleColor = 'var(--redColor)';
        } else {
            //else message is not error (AI has no error), change the chat bubble color back to default lightblackcolor
            chatbubbleColor = 'var(--lightBlackColor)';
        }
        //loading dots handling
        if (messages.at(-1).botMsg == "bot_loadin") {
            //If message is loading then display loadingDots along with user message
            formedMessages = `<li class="usr-msg">${messages.at(-1).userMsg}</li>
            <li class="ai-msg" style="background-color: ${chatbubbleColor}"><loadingdots-></loadingdots-></li>`;

            //insert message into chatbox
            chatMessagesBox.insertAdjacentHTML('beforeend', formedMessages);
        } else if (messages.at(-1).botMsg == "_interrupted_") {
            //if message is interrupted, replace with interrupted message
            let li = document.createElement('li');
            li.className = "ai-msg";
            li.style.cssText = `background-color: ${chatbubbleColor}`;
            li.innerHTML = "Message Interrupted :(";
            chatMessagesBox.replaceChild(li, chatMessagesBox.lastChild);
        } else {
            //if message not loading replace last 'bot_loadin' with bot message
            let li = document.createElement('li');
            li.className = "ai-msg";
            li.style.cssText = `background-color: ${chatbubbleColor}`;
            li.innerHTML = messages.at(-1).botMsg;
            chatMessagesBox.replaceChild(li, chatMessagesBox.lastChild);
        }
    }
    //Scroll to bottom of chatbox
    setTimeout(function () {
        //Creating a little delay so that all message can be appended into HTML
        chatMessagesBox.scrollTo({
            top: chatMessagesBox.scrollHeight, behavior: "smooth"
        });
    }, 10);
}

//Handling Reference Clicks
function handleReferClick(references) {
    references.forEach((reference) => {
        reference.addEventListener('click', async () => {
            if (urlObj.origin == "https://www.youtube.com" && urlObj.pathname == "/watch") {
                //Jumpto timestamp in video
                const time = reference.innerHTML;
                const [hours, minutes, seconds] = time.split(':').map(Number);
                const startTimeInSeconds = hours * 3600 + minutes * 60 + seconds;
                await chrome.tabs.sendMessage(currentTabID, { action: 'jumpToTimeStamp', timeStamp: startTimeInSeconds });
            } else if (urlObj.protocol == "file:") {
                const filePath = urlObj.pathname;
                const extName = filePath.substring(filePath.lastIndexOf('.') + 1);
                if (extName == "pdf") {
                    const page = reference.innerHTML;
                    const pageNumber = parseInt(page.substring(page.indexOf(':') + 1));
                    await chrome.tabs.sendMessage(currentTabID, { action: 'jumpToPage', page: pageNumber });
                }
            }
        });
    });
}

//Handle AI response Clicks
function handleAIResponseClick(aiResponses) {
    var isOptBtnCreated = false;
    var optionsButton;
    //Copy response to clipboard
    for (let i = 0; i < aiResponses.length; i++) {
        //Create options when right clicked
        aiResponses[i].addEventListener('contextmenu', function () {
            event.preventDefault();

            if (this.innerHTML.includes('<loadingdots->')) {
                //If loading dots displayed, create an option to stop loading
                if (!isOptBtnCreated) {
                    // Create a copy button
                    optionsButton = document.createElement('button');
                    optionsButton.innerText = 'Stop 🛑';
                    optionsButton.classList.add('ai-msg-opt-btn');
                    document.body.appendChild(optionsButton);
                    optionsButton.style.borderColor = "#ff4c4c";
                    optionsButton.style.top = event.clientY + 'px';
                    optionsButton.style.left = event.clientX + 'px';
                    isOptBtnCreated = true;

                    // Add click event listener
                    optionsButton.addEventListener('click', async function () {
                        await chrome.runtime.sendMessage({ action: 'stopGenerating', tabID: currentTabID });
                        showSnackbar(false, "Message stopped!", 3);
                        document.body.removeChild(optionsButton);
                        isOptBtnCreated = false;
                    });
                }
            } else if (this.innerText != "" && this.style.backgroundColor != "var(--redColor)") {
                if (!isOptBtnCreated) {
                    // Create a copy button
                    optionsButton = document.createElement('button');
                    optionsButton.innerText = 'Copy 📋';
                    optionsButton.classList.add('ai-msg-opt-btn');
                    document.body.appendChild(optionsButton);
                    optionsButton.style.borderColor = "#6b8afd";
                    optionsButton.style.top = event.clientY + 'px';
                    optionsButton.style.left = event.clientX + 'px';
                    isOptBtnCreated = true;

                    // Add click event listener
                    optionsButton.addEventListener('click', function () {
                        navigator.clipboard.writeText(aiResponses[i].innerText);
                        showSnackbar(false, "Copied to clipboard!", 2);
                        document.body.removeChild(optionsButton);
                        isOptBtnCreated = false;
                    });
                }
            }
        });
    }
    //Detect outside clicks and remove button
    document.addEventListener('mousedown', function (event) {
        if (isOptBtnCreated && !optionsButton.contains(event.target)) {
            document.body.removeChild(optionsButton);
            isOptBtnCreated = false;
        }
    });
}

//Update the language selector
function updateLangUI() {
    //Reseting color of all languages
    languages.forEach((lang) => {
        lang.style.color = 'var(--whiteColor)';
    });
    if (selectedLang === "English") {
        changeLangBtn.innerText = "EN";
    } else if (selectedLang === "Mandarin") {
        changeLangBtn.innerText = "ZH";
    } else if (selectedLang === "Hindi") {
        changeLangBtn.innerText = "HI";
    } else if (selectedLang === "Spanish") {
        changeLangBtn.innerText = "ES";
    } else if (selectedLang === "French") {
        changeLangBtn.innerText = "FR";
    } else if (selectedLang === "Arabic") {
        changeLangBtn.innerText = "AR";
    } else if (selectedLang === "Tamil") {
        changeLangBtn.innerText = "TA";
    }
    //Change color of selected language
    languages.forEach((lang) => {
        if (lang.innerText === selectedLang) {
            lang.style.color = 'var(--blueColor)';
        }
    });
}

async function updateMessagesUI(firstTimeFetching) {

    //Get the messages (if any) from session based on tabID
    let sessionDetails = {};
    sessionDetails = await chrome.storage.session.get(`${currentTabID}`);
    sessionDetails = sessionDetails[currentTabID];
    //If messages exist in session storage for the current tabID, then display messages
    if (sessionDetails != null) {
        isSessionEmpty = false;

        //Set language for this session
        selectedLang = sessionDetails.selectedLang
        updateLangUI();

        displayMessages(firstTimeFetching, sessionDetails.messages);
        //and finally display chatbox and hide no messages placeholder
        noMsgBox.style.animation = "fade-out 0.2s ease-out";
        noMsgBox.style.display = 'none';
        chatMessagesBox.style.animation = "fade-in 0.2s ease-in";
        chatMessagesBox.style.display = 'block';
    } else {
        isSessionEmpty = true;
        //If no messages found, Change the no messages placeholder according to current site url

        noMsgBox.innerHTML = messageToPutOnUI;

        //and finally display no message placeholder and hide chatbox
        chatMessagesBox.style.animation = "fade-out 0.2s ease-out";
        chatMessagesBox.style.display = 'none';
        noMsgBox.style.animation = "fade-in 0.2s ease-in";
        noMsgBox.style.display = 'flex';
    }

    //IF AI loading then show the loading indications
    if (isLoading) {
        sendMsgBtn.style.animation = "fade-out 0.2s ease-out";
        sendMsgBtn.style.display = 'none';
        loadingRing.style.display = 'block';
    } else {
        loadingRing.style.display = 'none';
        sendMsgBtn.style.animation = "fade-in 0.2s ease-in";
        sendMsgBtn.style.display = 'block';
    }

    //Update References
    const references = document.querySelectorAll('.refers');
    //Reference Clicks
    handleReferClick(references);

    //Update AI responses
    const aiResponses = document.querySelectorAll('.ai-msg');
    //AI Response Clicks
    handleAIResponseClick(aiResponses);
}

async function getSiteDetails(siteUrl) {
    if (isTabLoaded) {
        //Check if user's currently on YouTube/watch
        if (siteUrl.origin == "https://www.youtube.com") {
            requestType = "youtube_query";
            if (siteUrl.pathname == "/watch") {
                //check if user watching a music category video
                let vidDetails = await sendMsgToContentScript('getYTVideoDetails');
                if (vidDetails != null) {
                    if (vidDetails.vidCategory === "Music") {
                        disableInputs = true;
                        messageToPutOnUI = "<p>Oops! I cannot process music related videos 😞</p>"
                    } else {
                        disableInputs = false;
                        messageToPutOnUI = "<p><i>Type in \"summarize\" to get a summary of this video!</i><br>or<br><i>Ask a question related to this video!</i></p>";
                    }
                } else {
                    //Could not fetch the video details
                    disableInputs = true;
                    messageToPutOnUI = "<p>This video could not be processed! Please try later.</p>"
                }
            } else {
                disableInputs = true;
                messageToPutOnUI = "<p>Please play a video to proceed chatting!</p>"
            }
        } else if (siteUrl.origin == "https://mail.google.com") {
            requestType = "gmail_query";
            //Checking if any email is opened...
            if (siteUrl.hash.split('/')[1] == null) {
                //No ID in href (a.k.a No speific emails open)
                disableInputs = true;
                messageToPutOnUI = "<p>Please open a specific email to proceed chatting!</p>"
            } else {
                disableInputs = false;
                messageToPutOnUI = "<p><i>Ask a question related to this email!</i><br>or<br><i>Try saying \"Write a response email back about ...\"</i></p>";
            }
        } else if (urlObj.protocol == "chrome:") {
            //No sites opens (a.k.a empty new tab or chrome setting page, extensions page etc)
            requestType = "none";
            messageToPutOnUI = "<p>No site opened!<br><br><i>Please open a site to proceed chatting.</i></p>";
            disableInputs = true;
        } else if (urlObj.protocol == "file:") {
            //Check file extension
            const filePath = urlObj.pathname;
            const extName = filePath.substring(filePath.lastIndexOf('.') + 1);
            if (extName == "pdf") {
                requestType = "pdf_query";
                disableInputs = false;
                messageToPutOnUI = `<p><i>Ask any question related to this PDF.</i><br><br>⚠️ To begin chatting, you will be asked to upload the PDF.</p>`;
            } else {
                disableInputs = true;
                messageToPutOnUI = "<p>This file cannot be used for chatting 😞</p>";
            }
        } else {
            requestType = "general_query";
            messageToPutOnUI = "<p><i>Ask any question related to the content of this page!</i></p>";
        }
    } else if (noContentScript) {
        disableInputs = true;
        messageToPutOnUI = "<p>EXTENSION UPDATED<br><br>To enable the updates, please reload this page. 🔄</p>";
    } else {
        disableInputs = true;
        messageToPutOnUI = "<p>SITE LOADING...<br><br>Please wait while the site is fully loaded ⏳</p>";
    }
}

//Function to extract videoID from youtube url
function extractIDfromYTLink(url) {
    let regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    let match = url.match(regExp);
    return (match && match[7].length == 11) ? match[7] : false;
}

function getPDFData() {
    return new Promise((resolve, reject) => {
        if (isSessionEmpty) {
            //FormData seem to be having trouble as we're sending it to background script!
            //Converting to base64
            const reader = new FileReader();

            reader.onload = function () {
                const base64String = btoa(reader.result);
                resolve(base64String);
                showSnackbar(false, "Uploading PDF! Might take a while (depends on file size).", 6);
            };

            reader.onerror = function (error) {
                reject(error);
            };

            reader.readAsBinaryString(PDFFile);
        } else {
            resolve(`PDF data should exist at ${currentTabID}`);
        }
    });
}

async function callAPIinBackground() {
    /***
    Processing API calls in background scrpit, even if the user closes this popup the messages will be processed in the background.
    More Details? Please refer to 'processUserMsg' function in background script
    ***/
    let objectToSend = {};
    if (requestType === "youtube_query") {
        let vidDetails = await sendMsgToContentScript('getYTVideoDetails');
        let vid_title;
        if (vidDetails != null) {
            vid_title = vidDetails.vidTitle;
        } else { 
            vid_title = "null"
        }
        objectToSend = { action: 'callAPI', tabID: currentTabID, content: { req_type: requestType, vid_id: extractIDfromYTLink(currentTabURL), vid_title: vid_title, lang: selectedLang } };
    } else if (requestType === "gmail_query") {
        let messages = await sendMsgToContentScript('getGmailMessages');
        objectToSend = { action: 'callAPI', tabID: currentTabID, content: { req_type: requestType, messages: messages, lang: selectedLang } };
    }
    else if (requestType === "general_query") {
        let text = await sendMsgToContentScript('getCurrentContentAsText');
        objectToSend = { action: 'callAPI', tabID: currentTabID, content: { req_type: requestType, text: text, lang: selectedLang } };
    } else if (requestType === "pdf_query") {
        try {
            let base64String = await getPDFData();
            objectToSend = { action: 'callAPI', tabID: currentTabID, content: { req_type: requestType, pdf_b64: base64String, lang: selectedLang } };
        } catch (e) {
            console.error("FileReaderError: " + e);
        }
    }
    await chrome.runtime.sendMessage(objectToSend);
}

async function processMessage(userMessage) {
    //Set loading state
    isLoading = true;
    sendMsgBtn.style.animation = "fade-out 0.2s ease-out";
    sendMsgBtn.style.display = 'none';
    loadingRing.style.display = 'block';

    let messagesList = [];

    //If any messages found in the session storage already, first append those messages into messagesList
    let sessionDetails = {};
    sessionDetails = await chrome.storage.session.get(`${currentTabID}`);
    sessionDetails = sessionDetails[currentTabID]
    if (sessionDetails != null) {
        sessionDetails.messages.forEach((message) => {
            messagesList.push(message);
        });
    }

    //now append the new message from user into messagesList along with 'bot_loadin' for AI side
    let messageObj = { userMsg: userMessage, botMsg: "bot_loadin", isError: false };;
    messagesList.push(messageObj);

    //Store messagesList to storage session with key being currentTabID
    let finalObjForSession = {};
    finalObjForSession[currentTabID] = { messages: messagesList, selectedLang: selectedLang };
    await chrome.storage.session.set(finalObjForSession);

    //Now process userMsg with AI
    callAPIinBackground();

    //Call a UI update so that loading indication will appear from AI side
    await updateMessagesUI(firstTimeFetching = false);
}

async function clearCurrentTabChats() {
    if (!isLoading) {
        //Clear everything from the chatbox UI
        chatMessagesBox.innerHTML = "";
        //Delete session
        await chrome.storage.session.remove(`${currentTabID}`);
        //Update the UI
        await updateMessagesUI(firstTimeFetching = true);
    }
}

//getting select file whenever changed
fileInput.addEventListener('change', (e) => {
    if (e.target.files[0].type === "application/pdf") {
        PDFFile = e.target.files[0];
    } else {
        PDFFile = null;
    }
});

function sendMsg() {
    if (!/^\s*$/g.test(messageInput.value) && !isLoading && !disableInputs) {
        //Validating file for 'pdf_query'
        if (requestType === "pdf_query") {
            if (PDFFile != null) {
                processMessage(messageInput.value);
                messageInput.value = "";
                messageInput.focus();
            } else {
                if (isSessionEmpty) {
                    //If session is empty we need the file to process
                    fileInput.click();
                } else {
                    processMessage(messageInput.value);
                    messageInput.value = "";
                    messageInput.focus();
                }
            }
        } else {
            processMessage(messageInput.value);
            messageInput.value = "";
            messageInput.focus();
        }

    } else if (/^\s*$/g.test(messageInput.value)) {
        showSnackbar(true, "Message cannot be empty!", 3);
        messageInput.focus();
    } else if (isLoading) {
        showSnackbar(true, "Reply is loading, Hold tight!", 3);
    } else if (disableInputs && isLowBalance) {
        showSnackbar(true, "You ran out of tokens! Buy more tokens to proceed chatting.", 6);
    }
}

let isLangDropOpen = false;
let isMenuOpen = false;
changeLangBtn.addEventListener('click', () => {
    if (isLangDropOpen) {
        //Close Language Dropdown
        isLangDropOpen = false;
        langDropdown.style.animation = "fade-out 0.2s ease-out";
        langDropdown.style.display = "none";
    } else {
        if (isMenuOpen) {
            //Close Menu Dropdown (if open)
            isMenuOpen = false;
            menuDropdown.style.animation = "fade-out 0.2s ease-out";
            menuDropdown.style.display = "none";
        }
        //Open Language Dropdown
        isLangDropOpen = true;
        langDropdown.style.animation = "fade-in 0.1s ease-in";
        langDropdown.style.display = "block";
    }
});
languages.forEach((lang) => {
    //updating color of selected lang
    if (lang.innerText === selectedLang) {
        lang.style.color = 'var(--blueColor)';
    }
    lang.addEventListener('click', function () {
        selectedLang = lang.innerHTML;
        updateLangUI();
        //Close Language Dropdown
        isLangDropOpen = false;
        langDropdown.style.animation = "fade-out 0.2s ease-out";
        langDropdown.style.display = "none";
    });
});

menuBtn.addEventListener('click', () => {
    if (isMenuOpen) {
        //Close Menu Dropdown
        isMenuOpen = false;
        menuDropdown.style.animation = "fade-out 0.2s ease-out";
        menuDropdown.style.display = "none";
    } else {
        if (isLangDropOpen) {
            //Close Language Dropdown (if open)
            isLangDropOpen = false;
            langDropdown.style.animation = "fade-out 0.2s ease-out";
            langDropdown.style.display = "none";
        }
        //Open Menu Dropdown
        isMenuOpen = true;
        menuDropdown.style.animation = "fade-in 0.1s ease-in";
        menuDropdown.style.display = "block";
    }
});

clearChatBtn.addEventListener('click', () => {
    clearCurrentTabChats();
    //Close Menu Dropdown
    isMenuOpen = false;
    menuDropdown.style.animation = "fade-out 0.2s ease-out";
    menuDropdown.style.display = "none";
});

logoutBtn.addEventListener('click', async function () {
    await chrome.runtime.sendMessage({ action: "logoutUser" });
    //Close Menu Dropdown
    isMenuOpen = false;
    menuDropdown.style.animation = "fade-out 0.2s ease-out";
    menuDropdown.style.display = "none";
});

refreshBtn.addEventListener('click', async function () {
    await chrome.runtime.sendMessage({ action: 'authUser', explicit: true });//<- this will send a response back with user's details (Listen to 'userDetails' message from background.js)
    chatMessagesBox.innerHTML = "";
    updateMessagesUI(firstTimeFetching = true);
    //Close Menu Dropdown
    isMenuOpen = false;
    menuDropdown.style.animation = "fade-out 0.2s ease-out";
    menuDropdown.style.display = "none";
});

usageBtn.addEventListener('click', function () {
    const accountURL = "https://www.browserai.app/account";
    chrome.tabs.create({ url: accountURL });
    //Close Menu Dropdown
    isMenuOpen = false;
    menuDropdown.style.animation = "fade-out 0.2s ease-out";
    menuDropdown.style.display = "none";
});

messageInput.addEventListener('keypress', function (e) {
    if (e.key == 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMsg();
    }
});
sendMsgBtn.addEventListener('click', sendMsg);

async function main() {
    showLoadingScreen();
    //Sending message to background to get the user (if anyone logged in)
    await chrome.runtime.sendMessage({ action: 'authUser', explicit: false });//<- this will send a response back with user's details (Listen to 'userDetails' message from background.js)

    //Get current site details such as url and text...
    let [tab] = await chrome.tabs.query(queryOptions);
    currentTabURL = tab.url;
    currentTabID = tab.id;

    //Get the URL of this site without any search params or hashes
    urlObj = new URL(currentTabURL);
    //Sending messages only to site with https: protocol
    if (urlObj.protocol == "https:") {
        //Check if the current tab is loaded and ready
        if (tab.status == "complete") {
            /*Even if the tab is ready, occasionally (when extension is updated, etc..) the content script may not be loaded.
            Check if the content script is loaded and ready to receive messages*/
            try {
                isTabLoaded = await sendMsgToContentScript("isSiteLoaded");
            } catch (e) {
                if (e.message == "Could not establish connection. Receiving end does not exist.") {
                    //Ask user to reload this tab
                    noContentScript = true;
                } else {
                    console.error(e.message);
                }
            }
        } else if (tab.status == "loading") {
            isTabLoaded = false;
        } else {
            //Ask user to reload this tab
            noContentScript = true;
        }
    } else {
        //no https: protocol, so no content scripts. show no sites opened message
        isTabLoaded = true;
    }

    //Auto close popup after N seconds, if content is still loading or when no content script found
    if (!isTabLoaded || noContentScript) {
        let closeTime = 3;
        if (noContentScript) {
            showSnackbar(true, "Please reload this tab!", 3);
            closeTime = 6;
        } else {
            showSnackbar(true, "Please wait till tab fully loaded!", 3);
        }
        setTimeout(function () {
            window.close();
        }, closeTime * 1000);
    }

    await getSiteDetails(urlObj);
    //now update UI
    await updateMessagesUI(firstTimeFetching = true);

    //The content script does not has access to chrome.tabs, so we send the tabID from here and store it as var in contentscript 
    if (urlObj.protocol == "https:" && isTabLoaded) {
        //Sending messages only to site with https: protocol
        sendMsgToContentScript('storeMyTabID');
    }

    //Connecting to background via port aswell, so we can detect if this pop has been closed
    chrome.runtime.connect({ name: "popup" });
}

document.addEventListener('DOMContentLoaded', main);

//Receving Messages from background or content script
chrome.runtime.onMessage.addListener(async function (message, sender, sendResponseBack) {
    //Messages from background scriptjs / popupjs can be received here
    if (!message || typeof message !== 'object' || !sender) {
        // Ignore messages that weren't sent by our content script or popup script.
        console.error("Action Error OR Sender Error: Ignoring Request.");
        return;
    }

    switch (message.action) {
        case 'refreshUI': {
            /*When the background script wants to refresh the UI, it will send this'refreshUI' action. 
            (mostly this will be called when server responds back to a message sent by user)*/
            //Call 'updateMessagesUI' only to the received tabid
            if (message.tabid === currentTabID) {
                if (message.firstTime) {
                    /*IF Refresh requested with firstime fetch being true
                    Then clear everything from the chatbox UI*/
                    chatMessagesBox.innerHTML = "";
                }
                updateMessagesUI(firstTimeFetching = message.firstTime);
                //Update loading state
                isLoading = false;
            }
            break;
        } case 'updateBalance': {
            /*EachTime user sends a message-> if message is success, background.js will receive user balance from server, 
            then background.js will send this 'updateBalance' action along with the user's balance so update it.*/
            if (message.balance <= 0) {
                isLowBalance = true;
                tokensLeftDiv.style.color = 'var(--redColor)';
                tokensLeftDiv.style.opacity = 1;
                showSnackbar(true, "You ran out of tokens! Buy more tokens to proceed chatting.", 6);
            } else {
                isLowBalance = false;
                tokensLeftDiv.style.color = 'var(--whiteColor)';
                tokensLeftDiv.style.opacity = 0.7;
            }
            tokensLeftDiv.innerText = `You've ${message.balance} tokens to spare.`;
            break;
        } case 'userDetails': {
            /*EachTime user opens popup-> When user is successfully authenticated in background.js, 
            it will send this 'userDetails' action along with the user's details so update it.*/
            if (message.balance <= 0) {
                isLowBalance = true;
                tokensLeftDiv.style.color = 'var(--redColor)';
                tokensLeftDiv.style.opacity = 1;
                showSnackbar(true, "You ran out of tokens! Buy more tokens to proceed chatting.", 6);
            } else {
                isLowBalance = false;
                tokensLeftDiv.style.color = 'var(--whiteColor)';
                tokensLeftDiv.style.opacity = 0.7;
            }
            tokensLeftDiv.innerText = `You've ${message.balance} tokens to spare.`;
            showHomeScreen();
            break;
        } case 'showLogin': {
            /*When there's no tokens found or expired/When user clicks logout, this 'showLogin' action will be received from background,
            so force show login screen.*/
            showLoginScreen();
            if (message.tokenExpired) {
                showSnackbar(true, 'Session expired, Please login again!', 3);
            }
            break;
        } case 'logginAccessed': {
            //Hide loading indications
            loginLoadingRing.style.display = "none";
            loginBtn.style.animation = "fade-in 0.3s ease-in";
            loginBtn.style.display = "block";
            //On login-> When user tries to login, this 'logginAccessed' action will be received along with erros/success.
            if (message.isSuccess) {
                //Login Success
                tokensLeftDiv.innerText = `You've ${message.balance} tokens to spare.`;
                showSnackbar(false, `Hey ${message.userName}! Good to see you 👋`, 3);
                showHomeScreen();
            } else {
                //Show errors
                showSnackbar(true, message.message, 3);
            }
            break;
        } case 'showSnack': {
            //If the background script wants to show snacks, it will send this 'showSnack' action along with the message to display
            showSnackbar(message.isError, message.message, message.seconds);
            if (message.closePop) {
                //Sometimes the background script wants to close the popup (ex: stuck on loading screen), so close pop after message seconds
                setTimeout(function () {
                    window.close();
                }, (message.seconds + 1) * 1000);
            }
            break;
        }
    }
});
