/***
This script used to access anything related to page contents, DOM also can be manipulated here.
Remeber: Tab Details cannot be accessed here -> To access TabRelated Queries send a message via chrome.tabs.sendMessage
***/
let isWindowLoaded = false;
let isPopupOpen = true;
let currentTabID = "";

chrome.runtime.onMessage.addListener(async function (message, sender, sendResponseBack) {
    //Messages from background scriptjs / popupjs can be received here
    if (!message || typeof message !== 'object' || !sender) {
        // Ignore messages that weren't sent by our content script or popup script.
        console.error("Action Error OR Sender Error: Ignoring Request.");
        return;
    }
    switch (message.action) {
        case 'isSiteLoaded': {
            sendResponseBack({ isLoaded: isWindowLoaded });
            break;
        }
        case 'storeMyTabID': {
            currentTabID = message.tabID;
            break;
        }
        case 'getCurrentContentAsText': {
            if (isWindowLoaded) {
                await sendResponseBack({ bodyText: document.body.innerText });
            }
            break;
        }
        case 'getYTVideoDetails': {
            //Caution -> This method only works for 'www.youtube.com/watch?v=ididid'
            if (isWindowLoaded) {
                //Get video details, the following may not work if YouTube changed their structre.
                const microformatElement = document.getElementById('microformat');
                const scriptElement = microformatElement.querySelector('script[type="application/ld+json"]');
                const jsonLdScript = scriptElement.innerText;
                const jsonData = JSON.parse(jsonLdScript);
                await sendResponseBack({ vidCategory: jsonData.genre, vidTitle: jsonData.name });
            }
            break;
        }
        case 'jumpToTimeStamp': {
            jumpToTimeStamp(message.timeStamp);
            break;
        }
        case 'getGmailMessages': {
            if (isWindowLoaded) {
                msgs = await getEmailMessages();
                await sendResponseBack({ gmailMessages: msgs });
            }
            break;
        } case 'jumpToPage': {
            jumpToPagePDF(message.page);
            break
        }
    }
});

function getCurrentSiteUrl() {
    const urlObj = new URL(this.window.location.href);
    return urlObj;
}

//Youtube controls
let videoPlayer;
let watchingVideoID = "";
//Gmail controls
let wacthingEmailID = "";
//Listning to DOM changes based on 'transitionend'. -> eg: used to check transition from youtube.com to youtube.com/watch
document.addEventListener('transitionend', async (e) => {
    if (getCurrentSiteUrl().origin === "https://www.youtube.com" && getCurrentSiteUrl().pathname === "/watch") {
        //get the current video id
        if (watchingVideoID == "") {
            watchingVideoID = extractIDfromYTLink(this.window.location.href);
        }
        //get video player
        videoPlayer = document.getElementsByTagName('video')[0];

        /*the 'videoPlayer.onchange' seems to be not working!
        so getting progress bar and checking if video is changed, if video is changed clear the storage.session
        */
        if (e.target.id === 'progress') {
            //Video is changed
            //Get the videoID after video is changed
            let newVideoID = '';
            newVideoID = extractIDfromYTLink(videoPlayer.baseURI);

            if (newVideoID != watchingVideoID) {
                /**If changed video is not equal to old video user's been watching, then clear the session data.
                (i.e This video is new to me so clear the session.)
                But storage.session is not accesible here at contentscript so we need to send a message to background script asking to clear session.
                **/
                if (currentTabID != "") {
                    await chrome.runtime.sendMessage({ action: "clearStorageSession", tabID: currentTabID });
                }
                watchingVideoID = "";
            }
        }
    } else if (getCurrentSiteUrl().origin === "https://mail.google.com") {
        //Check if any emails open
        if (getCurrentSiteUrl().hash.split('/')[1] != null) {
            //Email is open so get the email ID based on URL hash
            wacthingEmailID = getCurrentSiteUrl().hash.split('/')[1];
        }
        //Whenever page has a change, get the hash and check for a newEmailID
        if (wacthingEmailID != "" && wacthingEmailID != getCurrentSiteUrl().hash.split('/')[1]) {
            //This email is new to me so clear the session data.
            if (currentTabID != "") {
                await chrome.runtime.sendMessage({ action: "clearStorageSession", tabID: currentTabID });
            }
            wacthingEmailID = "";
        }
    }
});

//Jumpto specific second in YT video player
function jumpToTimeStamp(timeStamp) {
    if (getCurrentSiteUrl().origin === "https://www.youtube.com" && getCurrentSiteUrl().pathname === "/watch" && videoPlayer != null) {
        videoPlayer.currentTime = timeStamp;
    }
}

function extractIDfromYTLink(url) {
    let regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    let match = url.match(regExp);
    return (match && match[7].length == 11) ? match[7] : false;
}

//Gmail controls
async function getEmailMessages() {
    let messages = new Array;

    //Validate Site Link
    if (getCurrentSiteUrl().origin === "https://mail.google.com" && getCurrentSiteUrl().hash.split('/')[1] != null) {
        //A specific email is open

        //Expand all shrinked emails on page -> 'Bk' element
        var Bk = document.getElementsByClassName("Bk");
        for (var i = 0; i < Bk.length; i++) {
            await Bk[i].click();
        }

        //Open all closed emails on the page -> adf' element
        var adf = document.getElementsByClassName("adf");
        for (var i = 0; i < adf.length; i++) {
            await adf[i].click();
        }

        //Get all emails on the page -> 'ii' element
        var list = document.getElementsByClassName("ii");

        for (var i = 0; i < list.length; i++) {
            //Get only the email content (a.k.a text of email)
            const tempElement = document.createElement('div');
            tempElement.innerHTML = list[i].innerHTML;
            const divsWithIDNotNull = Array.from(tempElement.getElementsByTagName('div')).filter(div => div.id !== '');
            messages.push(divsWithIDNotNull[0].innerText.trim());
        }

        messages.forEach((msg) => {
            //Remove empty messages
            if (msg.length == 0) {
                messages.splice(messages.indexOf(msg), 1);
            }
        });

        /*Scroll to bottom of div ':3'...
        Doing this just to make a little change in the page, so that 'transitionend' event will be triggered and clear session call will be much more efficient.
        */
        var emailDiv = document.getElementById(":3");
        emailDiv.scrollTop = emailDiv.scrollHeight;
    }
    return messages;
}

function jumpToPagePDF(page) {
    if (getCurrentSiteUrl().protocol == "file:") {
        const filePath = getCurrentSiteUrl().pathname;
        const extName = filePath.substring(filePath.lastIndexOf('.') + 1);
        if (extName == "pdf") {
            window.location.hash = `#page=${page}`;
            window.location.reload();
        }
    }
}

window.addEventListener('load', async function () {
    isWindowLoaded = true;
});