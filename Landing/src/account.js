import './styles/account.scss';
import Chart from 'chart.js/auto';
import { loadStripe } from '@stripe/stripe-js';
import { showSnack } from './commFuncts';

import logoIcon from './assets/logo.png';
import userIco from './assets/user.png';
import calenderIco from './assets/timetable.png';
import supportIco from './assets/chat.png';
import signoutIco from './assets/logout.png';
import dropDownIco from './assets/dots.png';
import userDelIco from './assets/deleteAccount.png';
import arrowDownIcon from './assets/arrowDown.png';
import wrdBalIco from './assets/balance.png';
import sucQryIco from './assets/sucQury.png';
import ytIco from './assets/yt.png';
import pdfIco from './assets/pdf.png';
import genIco from './assets/gen.png';
import gmIco from './assets/gm.png';
import menuOpenIco from './assets/list.png';

const API_URL = "https://api.browserai.app";

const mainLogo = document.getElementById('main-logo');
const mainMobLogo = document.getElementById('mob-main-logo');
mainLogo.src = logoIcon;
mainMobLogo.src = logoIcon;

const usrIcon = document.getElementById('user-icon');
usrIcon.src = userIco;
const clanderIcon = document.getElementById('calender-icon');
clanderIcon.src = calenderIco;
const supportIcon = document.getElementById('support-icon');
supportIcon.src = supportIco;
const signoutIcon = document.getElementById('signout-icon');
signoutIcon.src = signoutIco;
const dropDownIcon = document.getElementById('options-icon');
dropDownIcon.src = dropDownIco;
const usrDelIcon = document.getElementById('user-delete-icon');
usrDelIcon.src = userDelIco;
const tokenBalIcon = document.getElementById('tokens-left-icon');
tokenBalIcon.src = wrdBalIco;
const sucQryIcon = document.getElementById('success-query-icon');
sucQryIcon.src = sucQryIco;
const ytCardIcon = document.getElementById('yt-card-icon');
ytCardIcon.src = ytIco;
const pdfCardIcon = document.getElementById('pdf-card-icon');
pdfCardIcon.src = pdfIco;
const genCardIcon = document.getElementById('gen-card-icon');
genCardIcon.src = genIco;
const gmCardIcon = document.getElementById('gm-card-icon');
gmCardIcon.src = gmIco;
const menuIcon = document.getElementById('menu-icon');
menuIcon.src = menuOpenIco;
const menuIconMobile = document.getElementById('mob-menu-icon');
menuIconMobile.src = menuOpenIco;

const loadingCircle = document.querySelector('.loading-circ');
loadingCircle.style.borderTopColor = '#6b8bfd';

const timeSelector = document.getElementById('time-selector-icon');
timeSelector.src = arrowDownIcon;

const deleteAccountBtn = document.querySelector('.delete-acc-btn');
dropDownIcon.addEventListener('click', function () {
    if (deleteAccountBtn.style.display === "flex") {
        deleteAccountBtn.style.display = "none";
    } else {
        deleteAccountBtn.style.display = "flex";
    }
});

//Global vars, assigned with values on docLoaded
var userData = null;
var usageChart;

const chartTimeSelector = document.querySelector('.time-selector');
const chartTimeSelectorDropDown = document.querySelector('.time-selector-dropdown');
var lockChartTimeSelector = false;
[chartTimeSelector, timeSelector].forEach(tmeSelctor => {
    tmeSelctor.addEventListener('click', () => {
        if (!lockChartTimeSelector) {
            if (chartTimeSelectorDropDown.style.display === "block") {
                chartTimeSelectorDropDown.style.display = "none";
            } else {
                chartTimeSelectorDropDown.style.display = "block";
            }
        }
    });
});

const timeSelDesc = document.querySelector('.time-selector-desc');
const breakdownDesc = document.querySelector('.breakdown-desc');
const chartContainer = document.querySelector('.chart-usage');
const chartLoadingContainer = document.querySelector('.chart-loading');
const chartNoDataMsg = document.querySelector('.chart-no-data-msg');
chartTimeSelectorDropDown.addEventListener('click', function () {
    if (userData != null) {
        if (chartTimeSelectorDropDown.innerText == "7 Days") {
            usageChart.destroy();
            calcUsageShowTime(userData, 7);
            chartTimeSelectorDropDown.style.display = "none";
        } else {
            usageChart.destroy();
            calcUsageShowTime(userData, 30);
            chartTimeSelectorDropDown.style.display = "none";
        }
    } else {
        showSnack(true, "Your details not fully loaded yet! Please reload the page.", 4);
        chartTimeSelectorDropDown.style.display = "none";
    }
});

function buildUsageChart(labels, usage) {
    //Usage Chart
    function getGradientFill(ctx) {
        // Create a linear gradient from the top to bottom of the chart
        var gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(107, 138, 253, 0.4)'); // Start color at the top (transparent)
        gradient.addColorStop(1, 'rgba(107, 138, 253, 0)');   // End color at the bottom (transparent)
        return gradient;
    }

    const chart = document.getElementById('usage-chart').getContext('2d');
    //var labels = ['07 Jun', '12 Jun', '17 Jun', '22 Jun', '27 Jun', '04 Jul', '09 Jul'];
    //var usage = [10000, 80000, 102000, 115000, 280000, 100000, 25000];
    var data = {
        labels: labels,
        datasets: [{
            label: 'Tokens Used',
            data: usage,
            fill: true,
            backgroundColor: getGradientFill(chart),
            borderColor: '#6b8afd',
            tension: 0.3,
            borderRadius: 10,
            borderWidth: 2.5,
            pointBackgroundColor: '#6b8afd',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#fff',
        }]
    };

    usageChart = new Chart(chart, {
        type: 'line',
        data: data,
        options: {
            hoverRadius: 6,
            plugins: {
                legend: {
                    display: false,
                },
                tooltip: {
                    displayColors: false,
                }
            },
            scales: {
                y: {
                    display: true,
                    ticks: {
                        color: '#efeff341'

                    }
                },
                x: {
                    display: true,
                    ticks: {
                        color: '#efeff391'
                    }
                }
            },
        }
    });
}

const ytBreakdown = document.querySelector('.yt-breakdown');
const pdfBreakdown = document.querySelector('.pdf-breakdown');
const genBreakdown = document.querySelector('.gen-breakdown');
const gmBreakdown = document.querySelector('.gm-breakdown');
function updateUsage(data) {
    //Breakdown
    var totYoutubeUsage = 0;
    var totPDFUsage = 0;
    var totGenUsage = 0;
    var totGmUsage = 0;
    Object.keys(data).forEach(key => {
        if (data[key].youtube != null) {
            totYoutubeUsage += parseInt(data[key].youtube);
        }
        if (data[key].pdf != null) {
            totPDFUsage += parseInt(data[key].pdf);
        }
        if (data[key].general != null) {
            totGenUsage += parseInt(data[key].general);
        }
        if (data[key].gmail != null) {
            totGmUsage += parseInt(data[key].gmail);
        }
    });
    ytBreakdown.innerText = totYoutubeUsage;
    pdfBreakdown.innerText = totPDFUsage;
    genBreakdown.innerText = totGenUsage;
    gmBreakdown.innerText = totGmUsage;

    //Chart
    var labels = [];
    var usage = [];

    Object.keys(data).forEach(key => {
        labels.push(key);
        var total = 0;
        if (data[key].youtube != null) {
            total += data[key].youtube;
        }
        if (data[key].pdf != null) {
            total += data[key].pdf;
        }
        if (data[key].general != null) {
            total += data[key].general;
        }
        if (data[key].gmail != null) {
            total += data[key].gmail;
        }
        usage.push(total);
    });
    buildUsageChart(labels, usage);
}

//Open/Close Left Panel on smaller screens
const menuBtn = document.querySelector('.menu-btn');
const mobileMenuBtn = document.querySelector('#mob-menu-icon');
const leftPanel = document.querySelector('.left-panel-actions');
const leftPanelBlurArea = document.querySelector('.left-panel-blur');

var isMenuOpen = false;
function closOpenLeftPanel(act) {
    if (window.innerWidth < 980) {
        if (act == "open") {
            isMenuOpen = true;
            leftPanel.style.display = 'block';
            leftPanelBlurArea.style.display = 'block';
        }

        if (act == "close") {
            isMenuOpen = false;
            leftPanel.style.display = 'none';
            leftPanelBlurArea.style.display = 'none';
        }
    } else {
        //Keep the panel opened
        isMenuOpen = true;
        leftPanel.style.display = 'block';
        leftPanelBlurArea.style.display = 'block';
    }
}

menuBtn.addEventListener('click', function () {
    closOpenLeftPanel('open');
});

mobileMenuBtn.addEventListener('click', () => {
    if (isMenuOpen) {
        closOpenLeftPanel('close');
    } else {
        closOpenLeftPanel('open');
    }
});

leftPanelBlurArea.addEventListener('click', function () {
    closOpenLeftPanel('close');
});

//PopUp Messages and Forms
const popupScreen = document.getElementById('popup-panel');
const popupTitle = document.querySelector('.popup-title');
const popupDesc = document.querySelector('.popup-desc');
const popCloseBtn = document.querySelector('.pop-close-btn');
const popOkBtn = document.querySelector('.pop-ok-btn');
const finalDelAccBtn = document.querySelector('.final-del-acc-btn');
const popBtnLoading = document.querySelector('.popup-action-loading');

popCloseBtn.addEventListener('click', () => {
    popupScreen.style.display = 'none';
    deleteAccountBtn.style.display = "none";
});

popOkBtn.addEventListener('click', () => {
    /*This ok button is displyed when user is redirected from stripe checkout,
    The redirect comes with some params such as sessionID, so in order to clear those params we reload this page with out any params
    */
    window.location.href = "account";
});

function openClosePopup(act, popType) {
    if (act == "open") {
        if (popType == "support") {
            popupScreen.style.display = 'block';
            popupTitle.innerText = "Support / Feedback";
            popupDesc.innerHTML = "Type your queries and feedbacks below.<br>You'll receive a reply ASAP 🤗";
            supMsgSendBtn.style.display = 'block';
            finalDelAccBtn.style.display = 'none';
            spportMsgInput.style.display = 'block';
            popCloseBtn.style.display = "block";
            popOkBtn.style.display = "none";
        } else if (popType == "deleteAcc") {
            popupScreen.style.display = 'block';
            popupTitle.innerText = "⚠️ Warning";
            popupDesc.innerHTML = "This action is irreversible, and all your details including your recent purchases will be deleted from our database.";
            supMsgSendBtn.style.display = 'none';
            finalDelAccBtn.style.display = 'block';
            spportMsgInput.style.display = 'none';
            popCloseBtn.style.display = "block";
            popOkBtn.style.display = "none";
        } else if (popType == "paymentSuccess") {
            popupScreen.style.display = 'block';
            popupTitle.innerText = "✅ Success";
            popupDesc.innerHTML = "Your payment was successfull👍, and your account has been reloaded with 400,000 tokens.<br><br>Happy chatting 😁<br><br><i>Make sure to refresh the extension by clicking the three dots on the top right corner to update the balance.</i>";
            supMsgSendBtn.style.display = 'none';
            finalDelAccBtn.style.display = 'none';
            spportMsgInput.style.display = 'none';
            popCloseBtn.style.display = "none";
            popOkBtn.style.display = "block";
        } else if (popType == "paymentCanceled") {
            popupScreen.style.display = 'block';
            popupTitle.innerText = "❌ Canceled";
            popupDesc.innerHTML = "Your payment was unsuccessfull😔, please try again.<br><br><i>If your card has been deducted or if you have any errors please contatct us ASAP by clicking the Support button!</i>";
            supMsgSendBtn.style.display = 'none';
            finalDelAccBtn.style.display = 'none';
            spportMsgInput.style.display = 'none';
            popCloseBtn.style.display = "none";
            popOkBtn.style.display = "block";
        } else if (popType == "noExtension") {
            popupScreen.style.display = 'block';
            popupTitle.innerText = "⚠️ Extension Not Installed";
            popupDesc.innerHTML = "<b>BrowserAI extension is not installed!</b><br><br>This page is only your account's dashboard. Your chats and queries to AI will all be handled by the extension.<br><br>Kindly install the extension to start a conversation with the AI.<br><br><a href='https://chrome.google.com/webstore/detail/browserai/bhpdmckbphaighjibbenblnijpjklkda' style='color: #325DFF;' target='_blank'><i>Install BrowserAI Extension</i></a>";
            supMsgSendBtn.style.display = 'none';
            finalDelAccBtn.style.display = 'none';
            spportMsgInput.style.display = 'none';
            popCloseBtn.style.display = "block";
            popOkBtn.style.display = "none";
        }
    } else if (act == "close") {
        popupScreen.style.display = 'none';
    }
}

//Support Form
const supportBtn = document.querySelector('.support-btn');
const spportMsgInput = document.querySelector('.support-input');
const supMsgSendBtn = document.querySelector('.send-msg-btn');
supportBtn.addEventListener('click', () => {
    if (userData != null) {
        openClosePopup('open', "support");
        closOpenLeftPanel('close');
    } else {
        showSnack(true, "Your details not fully loaded yet! Please reload the page.", 4);
    }

});
supMsgSendBtn.addEventListener('click', async () => {

    //Send message
    if (spportMsgInput.value.length < 4) {
        showSnack(true, "Your message should be atleast 4 characters!", 3);
    } else {
        supMsgSendBtn.style.display = 'none';
        popBtnLoading.style.display = 'flex';
        try {
            const response = await fetch(API_URL + "/support_email", {
                method: "POST",
                mode: "cors",
                cache: "no-cache",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                },
                redirect: "follow",
                referrerPolicy: "no-referrer",
                body: JSON.stringify({ "message": spportMsgInput.value })
            });
            if (response.ok) {
                spportMsgInput.value = "";
                showSnack(false, "Your message has been received, we will get back to you ASAP!", 6);
                openClosePopup('close', "support");
            } else {
                throw new (response.statusText);
            }
        } catch (e) {
            console.error(`Request Failed: ${e.message}`);
            showSnack(true, "Something went wrong, please try again later!", 4);
        }
        supMsgSendBtn.style.display = 'block';
        popBtnLoading.style.display = 'none';
    }
});

//Account Deletion
deleteAccountBtn.addEventListener('click', () => {
    if (userData != null) {
        openClosePopup('open', "deleteAcc");
        closOpenLeftPanel('close');
    } else {
        showSnack(true, "Your details not fully loaded yet! Please reload the page.", 4);
    }
});
finalDelAccBtn.addEventListener('click', async () => {
    //show loading indications
    finalDelAccBtn.style.display = 'none';
    loadingCircle.style.borderTopColor = '#ff7070';
    popBtnLoading.style.display = 'flex';
    //Delete user account
    try {
        const response = await fetch(API_URL + "/delete_user", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
        });
        if (response.ok) {
            window.location.href = "login";
        } else {
            throw new (response.statusText);
        }
    } catch (e) {
        console.error(`Request Failed: ${e.message}`);
        showSnack(true, "Something went wrong, please try again later!", 6);
    }
    deleteAccountBtn.style.display = "none";
    //hide loading indications
    finalDelAccBtn.style.display = 'block';
    loadingCircle.style.borderTopColor = '#6b8bfd';
    popBtnLoading.style.display = 'none';
    openClosePopup('close', "deleteAcc");
});

//Update UI after Data fetch
const userName = document.querySelector('.user-name');
const userEmail = document.querySelector('.user-email');
const accCreated = document.querySelector('.acc-created');
const tokenBalance = document.querySelector('.tkn-balance');
const totQuries = document.querySelector('.suc-qry');
const notifs = document.querySelector('.notis');

function reflectUI(data) {
    userName.innerText = data.userName;
    userEmail.innerText = data.userEmail;
    accCreated.innerText = data.accCreated;
    tokenBalance.innerText = data.balance;
    totQuries.innerText = data.totalQuries;
    var activity = data.activity;
    for (let i = 0; i < activity.length; i++) {
        Object.keys(activity[i]).forEach(key => {
            var activityCard = document.createElement('div');
            activityCard.innerHTML = `
        <div class="notfi-card">
        <p class="notif-date">${key}</p>
        <p class="notif-msg">${activity[i][key]}</p>
        </div>`;
            notifs.appendChild(activityCard);
        });
    }
    //Scroll to bottom of notfis
    notifs.scrollTop = notifs.scrollHeight;
    if (!data.isVerified) {
        showSnack(false, "Account creation was successful, please confirm your email by visiting the link sent to your email.", 8);
    }
}
function calcUsageShowTime(data, showTime) {
    //Build usage
    var finalDataJson = {};
    if (showTime == 7) {
        //Only show the latetst 7 results
        finalDataJson = Object.fromEntries(Object.entries(data.usage).slice(-7));
        chartTimeSelector.innerText = "7 Days";
        chartTimeSelectorDropDown.innerText = "30 Days";
        timeSelDesc.innerText = "Showing usage for the last 7 Days";
        breakdownDesc.innerText = "Total tokens used in the last 7 Days";
    } else {
        if (Object.keys(data.usage).length <= 7) {
            //Letest results (mostly new users with few records) show all data
            finalDataJson = data.usage;
            chartTimeSelector.innerText = "Few Days";
            chartTimeSelectorDropDown.innerText = "30 Days";
            timeSelDesc.innerText = "Showing usage for the last few Days";
            breakdownDesc.innerText = "Total tokens used in the last few Days";
            lockChartTimeSelector = true;
        } else if (Object.keys(data.usage).length >= 30) {
            //All 30 days (Old users with all 30 days usage record) show last 30 data
            finalDataJson = Object.fromEntries(Object.entries(data.usage).slice(-30));
            chartTimeSelector.innerText = "30 Days";
            chartTimeSelectorDropDown.innerText = "7 Days";
            timeSelDesc.innerText = "Showing usage for the last 30 Days";
            breakdownDesc.innerText = "Total tokens used in the last 30 Days";
            lockChartTimeSelector = false;
        } else {
            //Middle results (Old users with few records) show to last 7 results
            finalDataJson = Object.fromEntries(Object.entries(data.usage).slice(-7));
            chartTimeSelector.innerText = "7 Days";
            chartTimeSelectorDropDown.innerText = "30 Days";
            timeSelDesc.innerText = "Showing usage for the last 7 Days";
            breakdownDesc.innerText = "Total tokens used in the last 7 Days";
            lockChartTimeSelector = true;
        }
    }
    updateUsage(finalDataJson);
}

//Auth Area
async function getUserDetails() {
    try {
        const response = await fetch(API_URL + "/user", {
            method: "GET",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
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
        if (e.message == 401) {
            throw new Error("Access_Token_Expired");
        } else if (e.message == 403) {
            throw new Error("User_Blocked");
        } else if (e.message === '500s') {
            showSnack(true, "Server has a problem! Please try again in a while.", 6);
        } else {
            showSnack(true, "Something went wrong! Please try again in a while.", 6);
        }
    }
}

async function refreshAccessToken() {
    try {
        const response = await fetch(API_URL + "/refresh", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer",
        });
        if (!response.ok) {
            if (response.status === 401) {
                //Ref token might be expired or not found
                throw new Error("Ref Token Expired");
            } else {
                throw new Error(response.statusText);
            }
        }
    } catch (e) {
        if (e.message == "Ref Token Expired") {
            console.info(`[Auth Info] Ref Token Expired or Not Found!`);
            throw new Error("Ref_Token_Expired");
        } else {
            console.error(e.message);
            showSnack(true, "Something went wrong! Please try again in a while.", 4);
        }
    }
}

//Logout 
const signoutBtn = document.querySelector('.signout-btn');
signoutBtn.addEventListener('click', logout);
async function logout() {
    try {
        const response = await fetch(API_URL + "/logout", {
            method: "POST",
            mode: "cors",
            cache: "no-cache",
            credentials: "include",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            redirect: "follow",
            referrerPolicy: "no-referrer"
        });
        if (response.ok) {
            window.location.href = "login";
        } else {
            throw new (response.statusText);
        }
    } catch (e) {
        console.error(`Request Failed: ${e.message}`)
        showSnack(true, 'Something went wrong! Please try again in a while.', 3);
    }
}

//Payments
const buyTokensBtn = document.querySelector('.buy-tokens-btn');
const buyTokenDesc = document.querySelector('.buy-details-hover');
const buyTokenBtnLoading = document.querySelector('.token-btn-loading');
//Display payment DESC on hover
buyTokensBtn.addEventListener('mouseenter', () => {
    buyTokenDesc.style.display = 'block';
});
buyTokensBtn.addEventListener('mouseleave', () => {
    buyTokenDesc.style.display = 'none';
});

//Create Payment session
buyTokensBtn.addEventListener('click', async () => {
    if (userData != null) {
        if (userData.isVerified) {
            //show loading indication
            buyTokenBtnLoading.style.display = 'block';
            buyTokensBtn.style.display = 'none';

            await fetch(API_URL + "/stripe_session", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json; charset=utf-8",
                },
            }).then(response => response.json()).then(data => {
                const { checkout_session_id, checkout_public_key } = data;
                initiateStripeCheckout(checkout_session_id, checkout_public_key);
            }).catch(error => {
                console.error(`Stripe Session Request Failed: ${error}`)
                showSnack(true, 'Something went wrong! Please try again in a while.', 3);
            });

            //hide loading indication
            buyTokenBtnLoading.style.display = 'none';
            buyTokensBtn.style.display = 'block';
        } else {
            showSnack(true, "You need to verify your email before making purchases!", 4);
        }
    } else {
        showSnack(true, "Your details not fully loaded yet! Please reload the page.", 4);
    }
});

async function initiateStripeCheckout(sessionId, pub_key) {
    const stripe = await new loadStripe(pub_key);
    stripe.redirectToCheckout({
        sessionId: sessionId,
    }).then(function (result) {
        /*Technically we cannot call to display the pop up's here, as the user is rediercted to stripe checkout.
        These lines below might work for internal checkout buttons (custom stripe checkouts, embedded into sites)
        */
        if (result.error) {
            //Payment Cancelled or error
            openClosePopup('open', 'paymentCanceled');
        } else {
            openClosePopup('open', 'paymentSuccess');
        }
    }).catch(error => {
        console.error('Stripe Redirect Failed:', error);
        showSnack(true, 'Something went wrong! Please try again in a while.', 3);
    });
}

//To validate payment success or cancel url
function getParameterByName(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, '\\$&');
    var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
}

//To check if user has the extension installed
function checkExtension() {
    const extensionId = 'bhpdmckbphaighjibbenblnijpjklkda';
    const requiredVersion = 1.0;
    try {
        chrome.runtime.sendMessage(extensionId, { message: "version" },
            function (reply) {
                if (reply && reply.version && reply.version < requiredVersion) {
                    // extension has an older version
                    showSnack(false, 'BrowserAI Extension has a new update. Please update it!', 6);
                }
            });
    } catch (e) {
        openClosePopup('open', "noExtension");
    }
}

//check browser type
function getBrowserType() {
    if ((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1) {
        return 'Opera';
    } else if (navigator.userAgent.indexOf("Edg") != -1) {
        return 'Edge';
    } else if (navigator.userAgent.indexOf("Chrome") != -1) {
        return 'Chrome';
    } else if (navigator.userAgent.indexOf("Safari") != -1) {
        return 'Safari';
    } else if (navigator.userAgent.indexOf("Firefox") != -1) {
        return 'Firefox';
    } else if ((navigator.userAgent.indexOf("MSIE") != -1) || (!!document.documentMode == true)) //IF IE > 10
    {
        return 'IE';
    } else {
        return 'unknown';
    }
}

//check if browser is mobile
function isMobileTablet() {
    var check = false;
    (function (a) {
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4)))
            check = true;
    })(navigator.userAgent || navigator.vendor || window.opera);
    return check;
}


document.addEventListener('DOMContentLoaded', async () => {
    //Show loading indication
    chartContainer.style.display = 'none';
    chartLoadingContainer.style.display = 'block';
    try {
        userData = await getUserDetails();
        if (userData) {
            reflectUI(userData);
            calcUsageShowTime(userData, 30);
            //Hide loading indication
            chartLoadingContainer.style.display = 'none';
            if (Object.keys(userData.usage).length === 0) {
                //No usage data found, so display no data message
                chartNoDataMsg.innerText = "No data available.";
                chartNoDataMsg.style.display = 'block';
            } else {
                //Display chart
                chartContainer.style.display = 'block';
            }
        } else {
            //Failed to get user data
            //Hide loading indication
            chartLoadingContainer.style.display = 'none';
            //No usage data found, so display no data message
            chartNoDataMsg.innerText = "Something went wrong! Please reload page...";
            chartNoDataMsg.style.display = 'block';
        }

    } catch (e) {
        if (e.message == "Access_Token_Expired") {
            try {
                await refreshAccessToken();
                userData = await getUserDetails();
                if (userData) {
                    reflectUI(userData);
                    calcUsageShowTime(userData, 30);
                    //Hide loading indication
                    chartLoadingContainer.style.display = 'none';
                    if (Object.keys(userData.usage).length === 0) {
                        //No usage data found, so display no data message
                        chartNoDataMsg.innerText = "No data available.";
                        chartNoDataMsg.style.display = 'block';
                    } else {
                        //Display chart
                        chartContainer.style.display = 'block';
                    }
                } else {
                    //Failed to get user data
                    //Hide loading indication
                    chartLoadingContainer.style.display = 'none';
                    //No usage data found, so display no data message
                    chartNoDataMsg.innerText = "Something went wrong! Please reload page...";
                    chartNoDataMsg.style.display = 'block';
                }
            } catch (e) {
                if (e.message == "Ref_Token_Expired") {
                    window.location.href = "login";
                }
            }
        } else if (e.message == "User_Blocked") {
            window.location.href = "login";
        }
    }

    /**
     IF user is redirected from the stripe checkout page, the url will contain "session_id" and "payment_status".
     Use those values to display the success of cancel popup.
     Technically we can validate these values using the stripe API, but it's unnecessary as there's a webhook handling the real callbacks from stripe API in the server.
     Some nerd users might parse in a random url with random sessionID, so we need to validate the length of sessionID as well
     **/
    const sessionID = getParameterByName('payment_session_id');
    const paymentStatus = getParameterByName('payment_status');
    if (sessionID != null && !paymentStatus != null && sessionID.length > 20) {
        if (paymentStatus == "success") {
            openClosePopup('open', 'paymentSuccess');
        } else if (paymentStatus == "canceled") {
            openClosePopup('open', 'paymentCanceled');
        }
    }

    //Check if user has extension only with chrome and non mobile devices
    if (getBrowserType() == 'Chrome' && !isMobileTablet()) {
        checkExtension();
    } else if (!isMobileTablet()) {
        showSnack(false, 'BrowserAI extension is currently only supported in Chrome browser.', 6);
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 980) {
        //To keep left panel opened
        closOpenLeftPanel('open');
    } else {
        closOpenLeftPanel('close');
    }
});