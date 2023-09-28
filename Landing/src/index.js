import './styles/index.scss';
import { gsap } from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

import logoIcon from './assets/logo.png';
import ytIcon from './assets/yt.png';
import gmIcon from './assets/gm.png';
import pdfIcon from './assets/pdf.png';
import genIcon from './assets/gen.png';
import sendIcon from './assets/send.png';
import scrollTopIcon from './assets/scrollUp.png'
import arrowDownIcon from './assets/arrowDown.png';

const mainLogo = document.getElementById('main-logo');
mainLogo.src = logoIcon;
const ytImg = document.getElementById('yt-icon');
ytImg.src = ytIcon;
const gmImg = document.getElementById('gm-icon');
gmImg.src = gmIcon;
const pdfImg = document.getElementById('pdf-icon');
pdfImg.src = pdfIcon;
const genImg = document.getElementById('gen-icon');
genImg.src = genIcon;
const sendMsgBtn = document.getElementById('send-message-btn');
sendMsgBtn.src = sendIcon;
const scrollToTop = document.getElementById('scroll-top');
scrollToTop.src = scrollTopIcon;
const faqArrowdowns = document.querySelectorAll('#faq-arrow');
faqArrowdowns.forEach((arrow) => {
    arrow.src = arrowDownIcon;
});

const descDiv = document.querySelector('.main-desc-div');
const titleDiv = document.querySelector('.main-title-div');
const solidColorDiv = document.querySelector('.solid-div');

//DESC
const firstDesc = document.querySelector('.main-desc-one');
const secondDesc = document.querySelector('.main-desc-two');
const thirdDesc = document.querySelector('.main-desc-three');
const fourthDesc = document.querySelector('.main-desc-four');

//Scroll progress
const scrllProgressOne = document.querySelector('.scrl-progress-one');
const scrllProgressTwo = document.querySelector('.scrl-progress-two');
const scrllProgressThree = document.querySelector('.scrl-progress-three');
const scrllProgressFour = document.querySelector('.scrl-progress-four');
const scrollProgressBar = document.querySelector('.scroll-progress');

//ChatDemo Props
const loadingRing = document.querySelector('.loader-ring');
const chatList = document.querySelector('.chat-demo');

//CSS Style props
const blackColor = '#131313';
const whiteColor = '#EFEFF3';

//Show scroll down icon
const scrlDownIcon = document.getElementById('scroll-down-icon');
let showScrlIcoTimer;
function showSrollIcon() {
    if (Math.round(descDiv.scrollTop) <= 5) {
        //User is on hero section or on descDiv start for more then 2 seconds, so show scroll down icon
        showScrlIcoTimer = setTimeout(function () {
            scrlDownIcon.style.display = 'block';
        }, 2000);
    } else {
        clearTimeout(showScrlIcoTimer);
        scrlDownIcon.style.display = 'none';
    }
}

const pricingBtn = document.querySelector('.pricing-btn');
pricingBtn.addEventListener("click", function () {
    gsap.to(descDiv, { scrollTo: descDiv.scrollHeight, duration: 0.3, ease: "Power4.easeOut" });
    gsap.to(window, { scrollTo: "#footer", duration: 0.7, ease: "Power4.easeOut" });

    //Hide scroll down icon
    clearTimeout(showScrlIcoTimer);
    scrlDownIcon.style.display = 'none';
});

//Scroll to top function
const scrollTopBtn = document.querySelector('.scroll-to-top');
scrollTopBtn.addEventListener('click', function () {
    gsap.to(descDiv, { scrollTo: -descDiv.scrollHeight, duration: 0.3, ease: "Power4.easeOut" });
    gsap.to(window, { scrollTo: "#hero", duration: 0.8, ease: "Power4.easeOut" });
});

var scrollPaddingCalculator;
if (window.innerHeight >= 863) {
    scrollPaddingCalculator = window.innerHeight * 0.45;
} else {
    scrollPaddingCalculator = window.innerHeight * 0.43;
}
//Scroll Progress tap scroll
scrllProgressOne.addEventListener('click', function () {
    gsap.to(descDiv, { scrollTo: descDiv.clientHeight - 10, duration: 2, ease: "Power4.easeOut" });
});
scrllProgressTwo.addEventListener('click', function () {
    gsap.to(descDiv, { scrollTo: (descDiv.clientHeight * 2) + scrollPaddingCalculator, duration: 2, ease: "Power4.easeOut" });
});
scrllProgressThree.addEventListener('click', function () {
    gsap.to(descDiv, { scrollTo: (descDiv.clientHeight * 3) + (scrollPaddingCalculator * 1.9), duration: 2, ease: "Power4.easeOut" });
});
scrllProgressFour.addEventListener('click', function () {
    gsap.to(descDiv, { scrollTo: descDiv.scrollHeight, duration: 2, ease: "Power4.easeOut" });
});

// Disable default scrolling behavior for ''titleDiv', descDiv', and 'solidColorDiv'
descDiv.addEventListener('wheel', function (e) {
    e.preventDefault();
}, { passive: false });
titleDiv.addEventListener('wheel', function (e) {
    e.preventDefault();
}, { passive: false });
solidColorDiv.addEventListener('wheel', function (e) {
    e.preventDefault();
}, { passive: false });

document.addEventListener('keydown', function (e) {
    if (e.keyCode === 38 || e.key === 'ArrowUp') {
        // The up arrow
        document.dispatchEvent(new WheelEvent('wheel', { deltaY: 40, bubbles: true, cancelable: true }));
    } else if (e.keyCode === 40 || e.key === 'ArrowUp') {
        // The down arrow
        document.dispatchEvent(new WheelEvent('wheel', { deltaY: -40, bubbles: true, cancelable: true }));
    }
});

// Add event listener to capture mouse wheel scrolling
document.addEventListener('wheel', function (e) {
    if (e.target.dataset.scrollBehaviour != "no-default-scroll") {
        // Alowing window scrolling anywhere out of elements which has NO "no-default-scroll" data- attribute (those elements got their own scrolling system [internel])
        // Cross-browser wheel delta
        var delta = Math.max(-1, Math.min(1, (e.wheelDelta || -e.deltaY || -e.detail)));
        if (delta < 0) {
            //scrolling down
            if (Math.round(descDiv.scrollTop) == 0) {
                //Scroll is at way top at Hero section, so scroll to desc section
                gsap.to(window, { scrollTo: titleDiv, duration: 0.8, ease: "Power4.easeOut" });
                //Change logo color
                gsap.to('.logo', { color: whiteColor, duration: 0.8 });
                //Slight increase to descDiv so that it will not stuck at 0
                descDiv.scrollTop = descDiv.scrollTop + 5;
            } else if ((Math.round(descDiv.scrollHeight - descDiv.offsetHeight) - 1) <= Math.round(descDiv.scrollTop)) {
                //Scroll is at the bottom of descDiv, so scroll to footer
                gsap.to(window, { scrollTo: "#footer", duration: 0.8, ease: "Power4.easeOut" });
            } else {
                //Scroll the descDiv
                gsap.to(descDiv, { scrollTo: descDiv.scrollTop - delta * 40, duration: 0.3, ease: "Power4.easeOut" });
            }
        } else if (delta > 0) {
            //scrolling up
            if ((Math.round(descDiv.scrollHeight - descDiv.offsetHeight) - 1) <= Math.round(descDiv.scrollTop)) {
                //Scroll is at the bottom of descDiv, so scroll up to desc section
                gsap.to(window, { scrollTo: titleDiv, duration: 0.8, ease: "Power4.easeOut" });
                //Slight decrease to descDiv so that it will not stuck at scrollTop
                descDiv.scrollTop = descDiv.scrollTop - 5;
            } else if (Math.round(descDiv.scrollTop) == 0) {
                //Scroll is at the top of descDiv, so scroll to hero section
                gsap.to(window, { scrollTo: "#hero", duration: 0.8, ease: "Power4.easeOut" });
                //Change logo color
                gsap.to('.logo', { color: blackColor, duration: 0.8 });
            } else {
                //Scroll the descDiv
                gsap.to(descDiv, { scrollTo: descDiv.scrollTop - delta * 40, duration: 0.3, ease: "Power4.easeOut" });
            }
        }
        chatList.style.cursor = 'default';
    } else {
        chatList.style.cursor = 'alias';
    }
});

descDiv.addEventListener('scroll', function () {
    var scrollBarMaxHeight;
    if (window.innerHeight >= 863) {
        //For larger screens css has different styles, so js to
        scrollBarMaxHeight = 695;
    } else {
        //For normal screens general css style
        scrollBarMaxHeight = 525;
    }
    var scrollProgress = ((descDiv.scrollTop - firstDesc.clientHeight)) * 0.29;
    if (scrollProgress <= scrollBarMaxHeight && scrollProgress >= 0) {
        //If the progress is within 'scrollBarMaxHeight' and 0 increase height ('scrollBarMaxHeight' is from CSS)
        scrollProgressBar.style.height = scrollProgress + 'px';
    }
    showSrollIcon();
});


//Send message demo
sendMsgBtn.addEventListener('click', function () {
    if (demoTextField.innerText.length > 1 && demoTextField.innerText !== '.') {
        var allPrevHumanMsgs = document.querySelectorAll('.human-msg');
        var isMessageFound = false;
        for (var i = 0; i < allPrevHumanMsgs.length; i++) {
            if (allPrevHumanMsgs[i].innerText === demoTextField.innerText) {
                //Message already in the list
                isMessageFound = true;
                break;
            }
        }
        if (!isMessageFound) {
            sendMsgBtn.style.display = 'none';
            loadingRing.style.display = 'flex';
            //Insert the human message
            var humanMessage = `<li class="human-msg" data-scroll-behaviour="no-default-scroll">${demoTextField.innerText}</li>`;
            chatList.insertAdjacentHTML('beforeend', humanMessage);
            //Insert AI message loadingdots
            var aiLoadingDots = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll"><loadingdots-></loadingdots-></li>';
            chatList.insertAdjacentHTML('beforeend', aiLoadingDots);
            //Get a templated reply for the message
            var aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">A reply from AI.</li>';
            switch (demoTextField.innerText) {
                case 'Summary':
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">Limahuli Garden Preserve is a botanical garden and nature preserve located on the North Shore of Kauai in the Hawaiian Islands. It is home to rare plants and trees which are an integral part of Hawaiian culture and language, and serves as a model of how humanity can be connected to and benefit from nature.</li>';
                    break;
                case 'List down all the spices mentioned in this video':
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">1:olena<br><br>Reference(s):<br>0:01:02</li>';
                    break;
                case 'When is this meeting scheduled?':
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">The meeting is scheduled to take place on June 6th.</li>';
                    break;
                case "I'm not available on that date, write a response email back":
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">Dear [Sender\'s Name],<br><br>Thank you for extending the invitation to join the online meeting on AI and Programming. I appreciate the opportunity to contribute to the discussion. However, I regret to inform you that I am not available on June 6th and will not be able to attend the meeting.<br><br>I apologize for any inconvenience caused and appreciate your understanding. If there are any future events or meetings related to AI and Programming, please do not hesitate to reach out to me. I would be more than happy to participate.<br><br>Thank you once again for considering me for this meeting. I hope it is a successful and insightful event.<br><br>Best regards,<br>[Your Name]</li>';
                    break;
                case 'What is the main context of this PDF?':
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">The main context of this PDF is the COVID-19 pandemic and its impact on various aspects such as the use of masks, digital tools for contact tracing, polio surveillance, air travel, and global statistics related to COVID-19 cases and deaths.</li>';
                    break;
                case 'List down all the terms mentioned in this page':
                    aiMessage = '<li class="ai-msg" data-scroll-behaviour="no-default-scroll">The terms mentioned in this page are:<br><br>- Terms of Service<br>- Acceptance of Terms<br>- User Eligibility<br>- Service Description<br>- User Obligations<br>- Payment Terms<br>- Privacy and Data Handling<br>- Termination<br>- Disclaimer of Warranties<br>- Limitation of Liability<br>- Privacy Policy<br>- Data Collection<br>- Data Usage<br>- Data Sharing<br>- Cookies and Tracking<br>- User Rights<br>- Security Measures<br>- Disclaimer<br>- Contact Information<br>- Compliance with Laws<br>- User Conduct<br>- Feedback and User Content<br>- Dispute Resolution<br>- Changes to Terms<br>- Changes to Policy<br>- Indemnification<br>- Refund & Usage Policy<br>- No Refunds<br>- Token Usage<br>- Token Usage Calculation<br>- Unforeseen Circumstances<br>- Quality of Service<br>- Policy Changes<br>- Cookies Policy<br>- Types of Cookies<br>- Purpose of Cookies<br>- User Consent</li>';
                    break;
            }
            setTimeout(function () {
                //Remove the loadingdots
                chatList.removeChild(chatList.lastChild);
                //Insert actual AI message
                chatList.insertAdjacentHTML('beforeend', aiMessage);
                loadingRing.style.display = 'none';
                sendMsgBtn.style.display = 'block';
                //Scroll to bottom of chatsList
                gsap.to(chatList, { scrollTo: chatList.scrollHeight, duration: 0.3, ease: "Power4.easeOut" });
            }, 1500);
            //Scroll to bottom of chatsList
            gsap.to(chatList, { scrollTo: chatList.scrollHeight, duration: 0.3, ease: "Power4.easeOut" });
        }
    }
});

//FAQ Section
const faqQuestions = document.querySelectorAll('.faq-q');

for (var i = 0; i < faqQuestions.length; i++) {
    faqQuestions[i].addEventListener('click', toggleAnswer);
}
function toggleAnswer() {
    var answer = this.nextElementSibling;

    // Toggle display of current answer
    if (answer.style.display === 'block') {
        answer.style.display = 'none';
    } else {
        answer.style.display = 'block';
    }

    // Hide other answers
    var allAnswers = document.querySelectorAll('.faq-a');
    for (var i = 0; i < allAnswers.length; i++) {
        if (allAnswers[i] !== answer) {
            allAnswers[i].style.display = 'none';
        }
    }
}
//Demo Chat anims
const demoTextField = document.querySelector('.demo-textfield-value');
const clickMeIcon = document.querySelector('.click-me-icon');
const blinkingCursor = document.querySelector('.demo-textfield-cursor');

function main() {
    //Scroll to top of page(incase if page refreshed)

    /*These animations are little complex to understand :( 
    The CSS styles are the initial position of each property, on scroll down the animation occures and it changes the posisitions,
    but on scroll back those positons will be reseted back to initiall positions.    
    */

    //-----------------------------------Youtube Section Animations
    //Youtube Text Effects (With Pinning)
    const ytT1 = gsap.timeline({
        scrollTrigger: {
            trigger: firstDesc,
            scroller: descDiv,
            start: "top top",
            end: () => "+=" + firstDesc.offsetHeight,
            scrub: 0.3,
            pin: true,
            markers: false
        }
    });
    //Scene : User just landed on page, nothing is changed, user starts scrolling...
    ytT1
        //1st use case from left sliding in
        .to('.yt-txt-one-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(blinkingCursor, { display: "block", duration: 4 })
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "Summary", duration: 18 })
        //'Or' from right sliding in
        .to('.yt-txt-slde-frm-rght', { marginRight: 0, duration: 10, ease: "Cric.easeOut" })
        //Hiding chat demos fields
        .to(clickMeIcon, { opacity: 0, duration: 0 })
        .to(demoTextField, { innerText: ".", duration: 8 })
        //2nd use case from left sliding in
        .to('.yt-txt-two-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "List down all the spices mentioned in this video", duration: 18 })
        //Hiding chat demos fields
        .to(clickMeIcon, { opacity: 0, duration: 0 })
        .to(demoTextField, { innerText: ".", duration: 8 })
        .to(blinkingCursor, { display: "none", duration: 4 })
        //Scalling out main title
        .to('.yt-main-title', { scale: 4, opacity: 0, duration: 2, ease: "Cric.easeOut" });



    //-----------------------------------Email Section Animations [Animations from Email to PDF]
    //Change Colors and Titles (No Pinning [Concept change over animations])
    const emailT1 = gsap.timeline({
        scrollTrigger: {
            trigger: secondDesc,
            scroller: descDiv,
            start: "top 75%",
            end: "top 10%",
            scrub: 0.3,
            pin: false,
        }
    });
    //Scene : User scrolled from yt section to email, user starts scrolling...
    emailT1
        .add("ChangeColors")
        //Hide yt desc
        .to(firstDesc, { opacity: 0, duration: 1 })
        //Change background colors
        .to(solidColorDiv, { scrollTop: solidColorDiv.children.item(1).offsetTop, duration: 28, ease: 'Power4.easeOut' }, "ChangeColors")
        .to(titleDiv, { scrollLeft: titleDiv.children.item(1).offsetLeft, duration: 28, ease: 'Power4.easeOut' }, "ChangeColors")
        .to('#use-case', { backgroundColor: "#F6E3DA", duration: 18, ease: 'Power4.easeOut' }, "ChangeColors")
        .to(scrollProgressBar, { backgroundColor: "#FF9662", duration: 2 })
        //Scale in main title
        .to(".gm-main-title", { scale: 1, opacity: 1, duration: 28, ease: 'Power4.easeOut' })
        //Bring in gm desc
        .to('#gm-icon', { opacity: 1, duration: 18 })
        .to('.gm-desc-title', { scale: 1.2, opacity: 1, duration: 18 });

    //Email Text Effects (With Pinning [change over is complete, now towards chat demo])
    const emailT2 = gsap.timeline({
        scrollTrigger: {
            trigger: secondDesc,
            scroller: descDiv,
            start: "top 5%",
            end: () => "+=" + secondDesc.offsetHeight,
            scrub: 0.3,
            pin: true,
        }
    });
    //Scene : The change over concept is complete, user starts scrolling...
    emailT2
        //1st use case from left sliding in
        .to('.gm-txt-one-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(blinkingCursor, { display: "block", duration: 4 })
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "When is this meeting scheduled?", duration: 18 })
        //'Or' from right sliding in
        .to('.gm-txt-slde-frm-rght', { marginRight: 0, duration: 10, ease: "Cric.easeOut" })
        //Hiding chat demos fields
        .to(clickMeIcon, { opacity: 0, duration: 0 })
        .to(demoTextField, { innerText: ".", duration: 8 })
        //2nd use case from left sliding in
        .to('.gm-txt-two-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "I'm not available on that date, write a response email back", duration: 18 })
        //Hiding chat demos fields
        .to(clickMeIcon, { opacity: 0, duration: 0 })
        .to(demoTextField, { innerText: ".", duration: 18 })
        .to(blinkingCursor, { display: "none", duration: 4 })
        //Scalling out main title
        .to('.gm-main-title', { scale: 4, opacity: 0, duration: 2, ease: "Cric.easeOut" });



    //-----------------------------------PDF Section Animations [Animations from PDF to General]
    //Change Colors and Titles (No Pinning [Concept change over animations])
    const pdfT1 = gsap.timeline({
        scrollTrigger: {
            trigger: thirdDesc,
            scroller: descDiv,
            start: "top 75%",
            end: "top 10%",
            scrub: 0.3,
            pin: false,
        }
    });
    //Scene : User scrolled from email section to pdf, user starts scrolling...
    pdfT1.add("ChangeColors")
        //Hide gm desc
        .to(secondDesc, { opacity: 0, duration: 1 })
        //Change background colors
        .to(solidColorDiv, { scrollTop: solidColorDiv.children.item(2).offsetTop, duration: 28 }, "ChangeColors")
        .to(titleDiv, { scrollLeft: titleDiv.children.item(2).offsetLeft, duration: 28, }, "ChangeColors")
        .to('#use-case', { backgroundColor: "#F6ECDB", duration: 18, ease: 'Power4.easeOut' })
        .to(scrollProgressBar, { backgroundColor: "#FFC961", duration: 2 })
        //Scale in main title
        .to(".pdf-main-title", { scale: 1, opacity: 1, duration: 28, ease: 'Power4.easeOut' },)
        //Bring in pdf desc
        .to('#pdf-icon', { opacity: 1, duration: 18 })
        .to('.pdf-desc-title', { scale: 1.2, opacity: 1, duration: 18 });

    //PDF Text Effects (With Pinning [change over is complete, now towards chat demo])
    const pdfT2 = gsap.timeline({
        scrollTrigger: {
            trigger: thirdDesc,
            scroller: descDiv,
            start: "top 5%",
            end: () => "+=" + thirdDesc.offsetHeight,
            scrub: 0.3,
            pin: true,
        }
    });
    //Scene : The change over concept is complete, user starts scrolling...
    pdfT2
        //use case from left sliding in
        .to('.pdf-txt-one-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(blinkingCursor, { display: "block", duration: 4 })
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "What is the main context of this PDF?", duration: 18 })
        //Hiding chat demos fields
        .to(clickMeIcon, { opacity: 0, duration: 0 })
        .to(demoTextField, { innerText: ".", duration: 18 })
        .to(blinkingCursor, { display: "none", duration: 4 })
        //Scalling out main title
        .to('.pdf-main-title', { opacity: 0, scale: 4, duration: 2, ease: "Cric.easeOut" });

    //-----------------------------------General Section Animations
    //Change Colors and Titles (No Pinning [Concept change over animations])
    const genT1 = gsap.timeline({
        scrollTrigger: {
            trigger: fourthDesc,
            scroller: descDiv,
            start: "top 95%",
            end: "top 20%",
            scrub: 0.3,
            pin: false,
        }
    });
    //Scene : User scrolled from pdf section to gen, user starts scrolling...
    genT1.add("ChangeColors")
        //Hide pdf desc
        .to(thirdDesc, { opacity: 0, duration: 1 })
        //Change background colors
        .to(solidColorDiv, { scrollTop: solidColorDiv.children.item(3).offsetTop, duration: 18 }, "ChangeColors")
        .to(titleDiv, { scrollLeft: titleDiv.children.item(3).offsetLeft, duration: 18, }, "ChangeColors")
        .to('#use-case', { backgroundColor: "#E4FFEC", duration: 18, ease: 'Power4.easeOut' })
        .to(scrollProgressBar, { backgroundColor: "#65FF90", duration: 2 })
        //Scale in main title
        .to(".gen-main-title", { scale: 1, opacity: 1, duration: 28, ease: 'Power4.easeOut' }, "ChangeColors")
        //Bring in gm desc
        .to('#gen-icon', { opacity: 1, duration: 18 })
        .to('.gen-desc-title', { scale: 1.2, opacity: 1, duration: 18 });

    //General Text Effects (With Pinning [change over is complete, now towards chat demo])
    const genT2 = gsap.timeline({
        scrollTrigger: {
            trigger: fourthDesc,
            scroller: descDiv,
            start: "top top",
            end: () => "+=" + thirdDesc.offsetHeight,
            scrub: 0.3,
            pin: true,
        }
    });
    /*Scene : The change over concept is complete, user starts scrolling...
    1:Bring the general use cases to center (sliding from left and right to center)
    2:Do chat demo animations
    */
    genT2
        //use case from left sliding in
        .to('.gen-txt-one-slde-frm-lft', { marginLeft: 0, duration: 18, ease: "Cric.easeOut" })
        //Chat demo for that use case
        .to(blinkingCursor, { display: "block", duration: 4 })
        .to(clickMeIcon, { opacity: 1, duration: 0 })
        .to(demoTextField, { innerText: "List down all the terms mentioned in this page", duration: 18 });
}

function isMobileTablet() {
    var check = false;
    (function (a) {
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4)))
            check = true;
    })(navigator.userAgent || navigator.vendor || window.opera);
    return check;
}

function updateChatSample() {
    //Based on screen size removes last message from the sample chat demo
    if (window.innerHeight < 863) {
        //Remove last one element from smaple-chats
        const sampleChatBox = document.querySelector('.smaple-chats');
        if (sampleChatBox.lastElementChild) {
            sampleChatBox.lastElementChild.remove();
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    if (isMobileTablet()) {
        //Site disabled for mobile/tablet devices
        const mainBody = document.getElementById('main-body');
        const unAvailableBody = document.getElementById('unavailable-body');

        mainBody.style.display = "none";
        document.body.style.display = "flex";
        document.body.style.justifyContent = "center";
        unAvailableBody.style.display = "flex";
    }
    main();
    showSrollIcon();
    updateChatSample();
});

function resetAllAnimations() {
    let Alltrigger = ScrollTrigger.getAll()
    Alltrigger.forEach(function (trigger) {
        trigger.kill(true);
        trigger.animation.kill(true);
    });

    main();

    gsap.to(descDiv, { scrollTo: firstDesc.offsetLeft, duration: 0, });
    gsap.to(titleDiv, { scrollTo: ".main-title-one", duration: 0, });
    gsap.to(solidColorDiv, { scrollTo: ".solid-div-one", duration: 0, });
    scrollProgressBar.style.backgroundColor = "#FF6B6B";
    scrollProgressBar.style.height = 0;
}

let resizeWait;
window.addEventListener('resize', function () {
    //Resetting scrolls if resized
    clearTimeout(resizeWait);
    resizeWait = setTimeout(resetAllAnimations, 100);
    updateChatSample();
});


//The messages loading dots
class LoadingDots extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `
            <div class="AI_is_loading" data-scroll-behaviour="no-default-scroll">
            <span class="loading__dot"></span>
            <span class="loading__dot"></span>
            <span class="loading__dot"></span>
            </div>
        `
    }
}
customElements.define('loadingdots-', LoadingDots);
