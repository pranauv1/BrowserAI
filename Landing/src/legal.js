import './styles/legal.scss';

import mainIcon from './assets/logo.png';

const mainLogo = document.getElementById('main-logo');
mainLogo.src = mainIcon;


const navTitles = document.querySelectorAll('.nav-title');

navTitles.forEach(function (title) {
    title.addEventListener('click', function () {
        const sectionName = title.getAttribute('data-section');
        const targetDiv = document.querySelector(`.${sectionName}`);

        if (targetDiv) {
            targetDiv.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const navListItems = document.querySelectorAll('.nav-contents-list');

navListItems.forEach(function (listItem) {
    listItem.addEventListener('click', function () {
        const termSection = listItem.getAttribute('data-section');
        const targetSection = document.getElementById(termSection);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});